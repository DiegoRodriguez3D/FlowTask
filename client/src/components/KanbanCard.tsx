import React from 'react';
import { Card as CardType } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { Draggable } from '@hello-pangea/dnd';

interface KanbanCardProps {
    card: CardType;
    className?: string;
    index: number;
}

const priorityColors = {
    Low: 'bg-green-100 text-green-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    High: 'bg-red-100 text-red-800'
};

export const KanbanCard: React.FC<KanbanCardProps> = ({ card, className, index }) => {
    return (
        <Draggable draggableId={card._id} index={index}>
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    style={{ ...provided.draggableProps.style }}
                    className={cn(
                        "bg-white p-3 rounded-md shadow-sm border border-gray-200 cursor-grab hover:border-gray-300 transition-all duration-200",
                        snapshot.isDragging && "shadow-2xl ring-2 ring-blue-400 rotate-1 scale-105 z-50",
                        className
                    )}
                >
                    <div className="flex justify-between items-start mb-2">
                        <h4 className="text-sm font-medium text-gray-900 line-clamp-2">{card.title}</h4>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                        {/* Priority Badge */}
                        <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", priorityColors[card.priority])}>
                            {card.priority}
                        </span>

                        {/* TODO: Add Assignees or Due Date icons here */}
                    </div>
                </div>
            )}
        </Draggable>
    );
};
