"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useStore } from "@/store/useStore";
import { Plus } from "lucide-react";
import { CreateBoardModal } from "@/components/modals/CreateBoardModal";

export default function Dashboard() {
  const { boards, fetchBoards, isLoading } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchBoards();
  }, [fetchBoards]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Your Boards</h1>
            <p className="text-gray-500 mt-1">Select a project to start working</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition shadow-sm"
          >
            <Plus className="w-4 h-4" />
            New Board
          </button>
        </div>

        {isLoading && boards.length === 0 ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {boards.map((board) => (
              <Link
                key={board._id}
                href={`/board/${board._id}`}
                className="group block bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all duration-200"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <span className="font-bold text-lg">{board.title.charAt(0).toUpperCase()}</span>
                  </div>
                </div>

                <h2 className="text-xl font-semibold text-gray-800 mb-2">{board.title}</h2>
                <p className="text-sm text-gray-500 mb-4">Project Board</p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white"></div>
                    <div className="w-6 h-6 rounded-full bg-gray-300 border-2 border-white"></div>
                  </div>
                </div>
              </Link>
            ))}

            {/* Empty State */}
            {boards.length === 0 && !isLoading && (
              <div className="col-span-full py-12 text-center text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
                <p className="mb-2">No boards found.</p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="text-blue-600 font-medium hover:underline"
                >
                  Create your first board
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <CreateBoardModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
