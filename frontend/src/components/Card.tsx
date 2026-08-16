'use client';

import React from 'react';
import { Card as CardType } from '@/types';
import { Button } from './Button';

interface CardProps {
  card: CardType;
  onDelete: (cardId: string) => void;
  isDragging?: boolean;
}

export const Card: React.FC<CardProps> = ({
  card,
  onDelete,
  isDragging = false,
}) => {
  const handleDelete = () => {
    if (confirm('Delete this card?')) {
      onDelete(card.id);
    }
  };

  return (
    <div
      className={`
        bg-white rounded-lg border-l-4 border-accent-yellow p-4 shadow-sm
        hover:shadow-md transition-shadow duration-200 cursor-grab active:cursor-grabbing
        ${isDragging ? 'opacity-50' : ''}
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
        <Button
          onClick={handleDelete}
          variant="ghost"
          size="sm"
          className="text-red-600 hover:bg-red-50 px-2"
          title="Delete card"
        >
          ×
        </Button>
      </div>
    </div>
  );
};
