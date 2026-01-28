import { create } from 'zustand';
import api from '@/lib/api';
import { io, Socket } from 'socket.io-client';

// Types (Mirroring Backend)
export type Priority = 'Low' | 'Medium' | 'High';

export interface Card {
    _id: string;
    title: string;
    description?: string;
    listId: string;
    boardId: string;
    priority: Priority;
}

export interface List {
    _id: string;
    title: string;
    boardId: string;
    cards: Card[]; // Populated structure for frontend convenience but might need adjustment if using cardsOrder
    cardsOrder: string[]; // Added to match backend
}

export interface Board {
    _id: string;
    title: string;
    lists: List[]; // Populated
    listsOrder: string[]; // Added to match backend
}

interface AppState {
    boards: Board[];
    currentBoard: Board | null;
    isLoading: boolean;
    error: string | null;
    socket: Socket | null;
    fetchBoards: () => Promise<void>;
    fetchBoard: (boardId: string) => Promise<void>;
    createBoard: (title: string, userId: string) => Promise<string | null>;
    moveCard: (cardId: string, sourceListId: string, destListId: string, newIndex: number) => Promise<void>;
    initializeSocket: (boardId: string) => void;
    updateBoardFromSocket: (data: any) => void;
}

const SOCKET_URL = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:5555';

export const useStore = create<AppState>((set, get) => ({
    boards: [],
    currentBoard: null,
    isLoading: false,
    error: null,
    socket: null,

    fetchBoards: async () => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.get('/boards');
            set({ boards: data, isLoading: false });
        } catch (err) {
            console.error(err);
            set({ error: 'Failed to fetch boards', isLoading: false });
        }
    },

    createBoard: async (title, userId) => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.post('/boards', { title, userId });
            const currentBoards = get().boards;
            set({ boards: [...currentBoards, data], isLoading: false });
            return data._id;
        } catch (err) {
            console.error(err);
            set({ error: 'Failed to create board', isLoading: false });
            return null;
        }
    },

    fetchBoard: async (boardId) => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.get(`/boards/${boardId}`);

            // Transform Backend Data (where listsOrder contains the actual Populated Lists)
            // and inside each list, cardsOrder contains the actual Populated Cards

            const transformedBoard: Board = {
                ...data,
                lists: (data.listsOrder || []).map((list: any) => ({
                    ...list,
                    cards: list.cardsOrder || []
                }))
            };

            set({ currentBoard: transformedBoard, isLoading: false });

            // Initialize Socket connection
            get().initializeSocket(boardId);
        } catch (err) {
            console.error(err);
            set({ error: 'Failed to fetch board', isLoading: false });
        }
    },

    initializeSocket: (boardId) => {
        const { socket } = get();
        if (socket) return;

        const newSocket = io(SOCKET_URL);

        newSocket.on('connect', () => {
            console.log('Connected to socket server');
            newSocket.emit('join_board', boardId);
        });

        newSocket.on('update_board', (payload) => {
            console.log('Received socket update:', payload);
            get().updateBoardFromSocket(payload);
        });

        set({ socket: newSocket });
    },

    updateBoardFromSocket: (payload) => {
        const { currentBoard } = get();
        if (!currentBoard) return;

        if (payload.type === 'CARD_MOVE') {
            const { sourceListId, destListId, newIndex, cardId } = payload.data; // data from server

            // Re-use logic from moveCard but without API call
            const newBoard = JSON.parse(JSON.stringify(currentBoard));
            const sourceList = newBoard.lists.find((l: List) => l._id === sourceListId);
            const destList = newBoard.lists.find((l: List) => l._id === destListId);

            if (!sourceList || !destList) return;

            const cardIndex = sourceList.cards.findIndex((c: Card) => c._id === cardId);
            if (cardIndex === -1) return;
            const [card] = sourceList.cards.splice(cardIndex, 1);

            card.listId = destListId;
            destList.cards.splice(newIndex, 0, card);

            set({ currentBoard: newBoard });
        }
    },

    moveCard: async (cardId, sourceListId, destListId, newIndex) => {
        const { currentBoard, socket } = get();
        if (!currentBoard) return;

        const oldIndex = currentBoard.lists.find(l => l._id === sourceListId)?.cards.findIndex(c => c._id === cardId);

        // 1. Optimistic Update
        const newBoard = JSON.parse(JSON.stringify(currentBoard)); // Deep clone
        const sourceList = newBoard.lists.find((l: List) => l._id === sourceListId);
        const destList = newBoard.lists.find((l: List) => l._id === destListId);

        if (!sourceList || !destList) return;

        // Remove from source
        const cardIndex = sourceList.cards.findIndex((c: Card) => c._id === cardId);
        if (cardIndex === -1) return;
        const [card] = sourceList.cards.splice(cardIndex, 1);

        // Update card data locally
        card.listId = destListId;

        // Add to destination
        destList.cards.splice(newIndex, 0, card);

        set({ currentBoard: newBoard });

        // 2. Emit Socket Event
        if (socket) {
            socket.emit('card_moved', {
                boardId: currentBoard._id,
                sourceListId,
                destListId,
                oldIndex,
                newIndex,
                cardId
            });
        }

        // 3. API Call
        try {
            await api.put(`/cards/${cardId}`, {
                listId: destListId,
                newIndex
            });
        } catch (err) {
            // Revert on error
            set({ currentBoard: currentBoard });
            console.error("Move failed", err);
            // Toast error here ideally
        }
    }
}));
