import { create } from 'zustand';

// Types (Mirroring Backend)
export type Priority = 'Low' | 'Medium' | 'High';

export interface Card {
    _id: string;
    title: string;
    description?: string;
    listId: string;
    boardId: string;
    priority: Priority;
    // TODO: Add other fields
}

export interface List {
    _id: string;
    title: string;
    boardId: string;
    cards: Card[]; // Populated structure for frontend convenience
}

export interface Board {
    _id: string;
    title: string;
    lists: List[]; // Populated
}

interface AppState {
    currentBoard: Board | null;
    setBoard: (board: Board) => void;
    moveCard: (cardId: string, sourceListId: string, destListId: string, newIndex: number) => void;
}

export const useStore = create<AppState>((set) => ({
    currentBoard: null,
    setBoard: (board) => set({ currentBoard: board }),
    moveCard: (cardId, sourceListId, destListId, newIndex) => {
        // Optimistic update logic to be implemented here
        console.log('Move card', { cardId, sourceListId, destListId, newIndex });
    }
}));
