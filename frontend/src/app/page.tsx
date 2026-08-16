'use client';

import { Board } from '@/components/Board';
import { useBoardState } from '@/hooks/useBoardState';

export default function Home() {
  const { board, addCard, deleteCard, renameColumn, moveCard } =
    useBoardState();

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b-4 border-accent-yellow shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-4xl font-bold text-navy-dark">Kanban Board</h1>
          <p className="text-gray-text mt-1">Manage your tasks with ease and elegance</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Board
          board={board}
          onRenameColumn={renameColumn}
          onAddCard={addCard}
          onDeleteCard={deleteCard}
          onMoveCard={moveCard}
        />
      </div>
    </main>
  );
}
