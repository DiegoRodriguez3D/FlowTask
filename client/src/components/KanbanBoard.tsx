"use client";

import React, { useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { KanbanList } from './KanbanList';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';

interface KanbanBoardProps {
    boardId: string;
}

export const KanbanBoard = ({ boardId }: KanbanBoardProps) => {
    const { currentBoard, fetchBoard, isLoading, error, moveCard } = useStore();

    useEffect(() => {
        if (boardId) {
            fetchBoard(boardId);
        }
    }, [fetchBoard, boardId]);

    const onDragEnd = (result: DropResult) => {
        const { destination, source, draggableId } = result;

        if (!destination) return;
        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) return;

        moveCard(
            draggableId,
            source.droppableId, // Source List ID
            destination.droppableId, // Dest List ID
            destination.index // New Index
        );
    };

    if (isLoading) return <div className="p-10 text-center">Loading board...</div>;
    if (error) return <div className="p-10 text-center text-red-500">{error}</div>;
    if (!currentBoard) return <div className="p-10 text-center">Board not found</div>;

    return (
        <DragDropContext onDragEnd={onDragEnd}>
            <div className="h-full flex flex-col">
                {/* Board Header */}
                <div className="h-14 border-b border-gray-200 bg-white px-4 flex items-center justify-between flex-shrink-0">
                    <h1 className="text-lg font-bold text-gray-800">{currentBoard.title}</h1>
                    <div className="flex -space-x-2">
                        {/* Avatars placeholder */}
                        <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white"></div>
                        <div className="w-8 h-8 rounded-full bg-purple-500 border-2 border-white"></div>
                    </div>
                </div>

                {/* Board Canvas */}
                <div className="flex-1 overflow-x-auto overflow-y-hidden bg-[#F3F4F6] p-4">
                    <div className="flex h-full gap-4">
                        {currentBoard.lists.map(list => (
                            <KanbanList key={list._id} list={list} />
                        ))}

                        {/* Add List Placeholder */}
                        <div className="flex-shrink-0 w-72 h-12 bg-gray-200/50 hover:bg-gray-200 rounded-lg flex items-center justify-center cursor-pointer transition-colors border-2 border-dashed border-gray-300">
                            <span className="text-gray-500 font-medium">Add another list</span>
                        </div>
                    </div>
                </div>
            </div>
        </DragDropContext>
    );
};
