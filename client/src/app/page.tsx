import { KanbanBoard } from "@/components/KanbanBoard";

export default function Home() {
  return (
    <main className="h-screen w-full overflow-hidden bg-gray-50">
      <KanbanBoard />
    </main>
  );
}
