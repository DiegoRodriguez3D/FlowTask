import React from 'react';
import { List as ListType } from '@/store/useStore';
import { KanbanCard } from './KanbanCard';
import { cn } from '@/lib/utils';
import { Plus } from 'lucide-react';
import { Droppable } from '@hello-pangea/dnd';

interface KanbanListProps {
    list: ListType;
}

export const KanbanList: React.FC<KanbanListProps> = ({ list }) => {
    return (
        <div className="flex-shrink-0 w-72 bg-gray-100/50 rounded-lg flex flex-col max-h-full">
            {/* Header */}
            <div className="p-3 flex items-center justify-between">
                <h3 className="font-semibold text-gray-700 text-sm">{list.title}</h3>
                <span className="text-xs text-gray-400 font-medium">{list.cards.length}</span>
            </div>

            {/* Cards Container */}
            <Droppable droppableId={list._id}>
                {(provided) => (
                    <div
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                        className="flex-1 overflow-y-auto px-2 pb-2 space-y-2 min-h-0 custom-scrollbar"
                    >
                        {list.cards.map((card, index) => (
                            <KanbanCard key={card._id} card={card} index={index} />
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>

            {/* Footer / Add Button */}
            <button className="m-2 p-2 flex items-center gap-2 text-gray-500 hover:bg-gray-200 rounded-md text-sm transition-colors">
                <Plus className="w-4 h-4" />
                <span>Add Card</span>
            </button>
        </div>
    );
};
