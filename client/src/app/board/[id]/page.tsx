"use client";

import { KanbanBoard } from "@/components/KanbanBoard";
import { useParams } from "next/navigation";

export default function BoardPage() {
    const params = useParams();
    const id = params.id as string;

    return (
        <main className="h-screen w-full overflow-hidden bg-gray-50">
            <KanbanBoard boardId={id} />
        </main>
    );
}
