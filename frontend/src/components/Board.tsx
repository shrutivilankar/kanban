'use client';

import React from 'react';
import {
  DndContext,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { Board as BoardType } from '@/types';
import { Column } from './Column';

interface BoardProps {
  board: BoardType;
  onRenameColumn: (columnId: string, newTitle: string) => void;
  onAddCard: (columnId: string, title: string, details: string) => void;
  onDeleteCard: (cardId: string) => void;
  onMoveCard: (
    cardId: string,
    sourceColumnId: string,
    targetColumnId: string,
    newPosition: number
  ) => void;
}

export const Board: React.FC<BoardProps> = ({
  board,
  onRenameColumn,
  onAddCard,
  onDeleteCard,
  onMoveCard,
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const activeCardId = active.id as string;
    const overData = over.data.current;

    if (!overData) return;

    const activeCard = board.cards.find((c) => c.id === activeCardId);
    if (!activeCard) return;

    const sourceColumnId = activeCard.columnId;
    const targetColumnId = (overData.columnId as string) ?? sourceColumnId;

    const targetColumn = board.columns.find((c) => c.id === targetColumnId);
    if (!targetColumn) return;

    const overCardIndex = targetColumn.cardIds.indexOf(over.id as string);
    const newPosition =
      typeof overData.position === 'number'
        ? overData.position
        : overCardIndex >= 0
          ? overCardIndex
          : targetColumn.cardIds.length;

    if (
      sourceColumnId !== targetColumnId ||
      newPosition !== targetColumn.cardIds.indexOf(activeCardId)
    ) {
      onMoveCard(activeCardId, sourceColumnId, targetColumnId, newPosition);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 auto-rows-max" role="main" aria-label="Kanban board columns">
        {board.columns.map((column) => {
          const columnCards = column.cardIds
            .map((cardId) => board.cards.find((card) => card.id === cardId))
            .filter((card): card is NonNullable<typeof card> => Boolean(card));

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
    </DndContext>
  );
};
