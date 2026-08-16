'use client';

import React from 'react';
import { Board as BoardType } from '@/types';
import { Column } from './Column';

interface BoardProps {
  board: BoardType;
  onRenameColumn: (columnId: string, newTitle: string) => void;
  onAddCard: (columnId: string, title: string, details: string) => void;
  onDeleteCard: (cardId: string) => void;
}

export const Board: React.FC<BoardProps> = ({
  board,
  onRenameColumn,
  onAddCard,
  onDeleteCard,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 auto-rows-max">
      {board.columns.map((column) => {
        const columnCards = board.cards.filter(
          (card) => card.columnId === column.id
        );
        return (
          <Column
            key={column.id}
            column={column}
            cards={columnCards}
            onRenameColumn={onRenameColumn}
            onAddCard={onAddCard}
            onDeleteCard={onDeleteCard}
          />
        );
      })}
    </div>
  );
};
