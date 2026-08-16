'use client';

import { useState, useEffect } from 'react';
import { Board as BoardType, Card } from '@/types';
import { Board } from '@/components/Board';
import { dummyData } from '@/data/dummyData';

export default function Home() {
  const [board, setBoard] = useState<BoardType>(dummyData);

  const handleRenameColumn = (columnId: string, newTitle: string) => {
    setBoard((prev) => ({
      ...prev,
      columns: prev.columns.map((col) =>
        col.id === columnId ? { ...col, title: newTitle } : col
      ),
    }));
  };

  const handleAddCard = (columnId: string, title: string, details: string) => {
    const newCardId = `card-${Date.now()}`;
    const newCard: Card = {
      id: newCardId,
      title,
      details,
      columnId,
    };
    setBoard((prev) => ({
      ...prev,
      cards: [...prev.cards, newCard],
      columns: prev.columns.map((col) =>
        col.id === columnId
          ? { ...col, cardIds: [...col.cardIds, newCardId] }
          : col
      ),
    }));
  };

  const handleDeleteCard = (cardId: string) => {
    setBoard((prev) => {
      const card = prev.cards.find((c) => c.id === cardId);
      return {
        ...prev,
        cards: prev.cards.filter((c) => c.id !== cardId),
        columns: prev.columns.map((col) =>
          card && col.id === card.columnId
            ? { ...col, cardIds: col.cardIds.filter((id) => id !== cardId) }
            : col
        ),
      };
    });
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b-4 border-accent-yellow shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-4xl font-bold text-navy-dark">Kanban Board</h1>
          <p className="text-gray-text mt-1">Manage your tasks with ease</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Board
          board={board}
          onRenameColumn={handleRenameColumn}
          onAddCard={handleAddCard}
          onDeleteCard={handleDeleteCard}
        />
      </div>
    </main>
  );
}
