"use client";

import React, { useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { KanbanList } from './KanbanList';

// Dummy Data for Sprint 2 Visualization
const DUMMY_DATA = {
    _id: 'board-1',
    title: 'FlowTask Development',
    lists: [
        {
            _id: 'list-1',
            title: 'To Do',
            boardId: 'board-1',
            cards: [
                { _id: 'card-1', title: 'Setup Project', priority: 'High', listId: 'list-1', boardId: 'board-1' },
                { _id: 'card-2', title: 'Install Dependencies', priority: 'Medium', listId: 'list-1', boardId: 'board-1' }
            ]
        },
        {
            _id: 'list-2',
            title: 'In Progress',
            boardId: 'board-1',
            cards: [
                { _id: 'card-3', title: 'Build UI Components', priority: 'High', listId: 'list-2', boardId: 'board-1' }
            ]
        },
        {
            _id: 'list-3',
            title: 'Done',
            boardId: 'board-1',
            cards: [
                { _id: 'card-4', title: 'Plan Architecture', priority: 'Low', listId: 'list-3', boardId: 'board-1' }
            ]
        }
    ]
};

export const KanbanBoard = () => {
    const { currentBoard, setBoard } = useStore();

    useEffect(() => {
        // Simulate fetching data
        setBoard(DUMMY_DATA as any);
    }, [setBoard]);

    if (!currentBoard) return <div className="p-10 text-center">Loading board...</div>;

    return (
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
    );
};
