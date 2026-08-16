'use client';

import { useState, useCallback } from 'react';
import { arrayMove } from '@dnd-kit/sortable';
import { Board, Card } from '@/types';
import { dummyData } from '@/data/dummyData';

export const useBoardState = () => {
  const [board, setBoard] = useState<Board>(dummyData);

  const addCard = useCallback(
    (columnId: string, title: string, details: string) => {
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
    },
    []
  );

  const deleteCard = useCallback((cardId: string) => {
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
  }, []);

  const renameColumn = useCallback((columnId: string, newTitle: string) => {
    setBoard((prev) => ({
      ...prev,
      columns: prev.columns.map((col) =>
        col.id === columnId ? { ...col, title: newTitle } : col
      ),
    }));
  }, []);

  const moveCard = useCallback(
    (
      cardId: string,
      sourceColumnId: string,
      targetColumnId: string,
      newPosition: number
    ) => {
      setBoard((prev) => {
        const card = prev.cards.find((c) => c.id === cardId);
        if (!card) return prev;

        const sourceColumn = prev.columns.find((c) => c.id === sourceColumnId);
        const targetColumn = prev.columns.find((c) => c.id === targetColumnId);

        if (!sourceColumn || !targetColumn) return prev;

        const updatedColumns = prev.columns.map((col) => {
          if (col.id === sourceColumnId && col.id === targetColumnId) {
            const cardIds = [...col.cardIds];
            const originalIndex = cardIds.indexOf(cardId);
            if (originalIndex < 0) return col;

            return {
              ...col,
              cardIds: arrayMove(cardIds, originalIndex, newPosition),
            };
          }

          if (col.id === sourceColumnId) {
            return {
              ...col,
              cardIds: col.cardIds.filter((id) => id !== cardId),
            };
          }

          if (col.id === targetColumnId) {
            const newCardIds = [...col.cardIds];
            const insertIndex = Math.min(Math.max(newPosition, 0), newCardIds.length);
            newCardIds.splice(insertIndex, 0, cardId);
            return {
              ...col,
              cardIds: newCardIds,
            };
          }

          return col;
        });

        return {
          ...prev,
          columns: updatedColumns,
          cards: prev.cards.map((c) =>
            c.id === cardId ? { ...c, columnId: targetColumnId } : c
          ),
        };
      });
    },
    []
  );

  return {
    board,
    addCard,
    deleteCard,
    renameColumn,
    moveCard,
  };
};
