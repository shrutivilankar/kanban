'use client';

import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card as CardType } from '@/types';
import { Button } from './Button';

interface CardProps {
  card: CardType;
  index?: number;
  onDelete: (cardId: string) => void;
}

export const Card: React.FC<CardProps> = ({ card, index = 0, onDelete }) => {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    data: { columnId: card.columnId, position: index },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const stopCardDrag = (event: React.SyntheticEvent) => {
    event.stopPropagation();
  };

  const handleDeleteClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    stopCardDrag(event);
    setIsConfirmingDelete(true);
  };

  const handleDeleteConfirm = (event?: React.MouseEvent<HTMLButtonElement>) => {
    event?.stopPropagation();
    onDelete(card.id);
    setIsConfirmingDelete(false);
  };

  const handleDeleteCancel = (event?: React.MouseEvent<HTMLButtonElement>) => {
    event?.stopPropagation();
    setIsConfirmingDelete(false);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`
        bg-white rounded-lg border-l-4 border-accent-yellow p-4 shadow-sm
        hover:shadow-md transition-shadow duration-200 cursor-grab active:cursor-grabbing
        ${isDragging ? 'opacity-50 shadow-lg' : ''}
      `}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-navy-dark text-sm line-clamp-2">
            {card.title}
          </h3>
          {card.details && (
            <p className="text-xs text-gray-text mt-2 line-clamp-3">
              {card.details}
            </p>
          )}
        </div>

        {isConfirmingDelete ? (
          <div className="flex gap-2 items-center">
            <span className="text-xs font-medium text-red-600">Delete this card?</span>
            <Button
              type="button"
              onPointerDown={stopCardDrag}
              onClick={handleDeleteCancel}
              variant="ghost"
              size="sm"
              className="text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onPointerDown={stopCardDrag}
              onClick={handleDeleteConfirm}
              variant="danger"
              size="sm"
            >
              Delete
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            onPointerDown={stopCardDrag}
            onClick={handleDeleteClick}
            variant="ghost"
            size="sm"
            className="text-red-600 hover:bg-red-50 px-2"
            title="Delete card"
          >
            ×
          </Button>
        )}
      </div>
    </div>
  );
};
