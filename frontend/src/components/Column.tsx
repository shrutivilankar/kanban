'use client';

import React, { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Column as ColumnType, Card as CardType } from '@/types';
import { Card } from './Card';
import { Button } from './Button';
import { Input } from './Input';

interface ColumnProps {
  column: ColumnType;
  cards: CardType[];
  onRenameColumn: (columnId: string, newTitle: string) => void;
  onAddCard: (columnId: string, title: string, details: string) => void;
  onDeleteCard: (cardId: string) => void;
}

export const Column: React.FC<ColumnProps> = ({
  column,
  cards,
  onRenameColumn,
  onAddCard,
  onDeleteCard,
}) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editedTitle, setEditedTitle] = useState(column.title);
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');
  const [newCardDetails, setNewCardDetails] = useState('');
  const [titleError, setTitleError] = useState('');

  const { setNodeRef, isOver } = useDroppable({
    id: `column-${column.id}`,
    data: {
      columnId: column.id,
    },
  });

  const handleTitleSave = () => {
    const trimmed = editedTitle.trim();
    if (!trimmed) {
      setTitleError('Column title cannot be empty');
      return;
    }
    if (trimmed.length > 50) {
      setTitleError('Title must be 50 characters or less');
      return;
    }
    onRenameColumn(column.id, trimmed);
    setIsEditingTitle(false);
    setTitleError('');
  };

  const handleTitleCancel = () => {
    setEditedTitle(column.title);
    setIsEditingTitle(false);
    setTitleError('');
  };

  const handleAddCard = () => {
    const trimmed = newCardTitle.trim();
    if (!trimmed) {
      setTitleError('Card title cannot be empty');
      return;
    }
    if (trimmed.length > 100) {
      setTitleError('Title must be 100 characters or less');
      return;
    }
    onAddCard(column.id, trimmed, newCardDetails.trim());
    setNewCardTitle('');
    setNewCardDetails('');
    setIsAddingCard(false);
    setTitleError('');
  };

  const handleAddCardCancel = () => {
    setNewCardTitle('');
    setNewCardDetails('');
    setIsAddingCard(false);
    setTitleError('');
  };

  return (
    <div
      ref={setNodeRef}
      role="region"
      aria-label={`${column.title} column with ${cards.length} card${cards.length !== 1 ? 's' : ''}`}
      className={`flex flex-col h-full bg-gray-100 rounded-xl p-4 gap-4 min-h-screen md:min-h-fit transition-all duration-200 shadow-sm ${
        isOver ? 'bg-blue-primary/5 ring-2 ring-blue-primary shadow-md' : ''
      }`}
    >
      {/* Column Header */}
      <div className="space-y-2">
        {isEditingTitle ? (
          <div className="space-y-2">
            <input
              type="text"
              value={editedTitle}
              onChange={(e) => {
                setEditedTitle(e.target.value);
                setTitleError('');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleTitleSave();
                if (e.key === 'Escape') handleTitleCancel();
              }}
              className="w-full px-2 py-1 border-2 border-accent-yellow rounded font-semibold text-navy-dark focus:outline-none focus:ring-2 focus:ring-accent-yellow focus:ring-offset-2 transition-all duration-200"
              autoFocus
              maxLength={50}
              aria-label="Edit column title"
            />
            {titleError && (
              <p className="text-xs text-red-600" role="alert">{titleError}</p>
            )}
            <div className="flex gap-2">
              <Button
                onClick={handleTitleSave}
                variant="secondary"
                size="sm"
                aria-label="Save column title"
              >
                Save
              </Button>
              <Button
                onClick={handleTitleCancel}
                variant="ghost"
                size="sm"
                aria-label="Cancel editing column title"
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <button
              onClick={() => setIsEditingTitle(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsEditingTitle(true);
                }
              }}
              className="text-lg font-bold text-navy-dark cursor-pointer hover:text-blue-primary hover:underline transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-yellow focus:ring-offset-2 rounded px-1"
              aria-label={`Rename ${column.title} column`}
              title="Click or press Enter to rename column"
            >
              {column.title}
            </button>
            <span className="text-xs font-medium text-gray-text bg-white px-2 py-1 rounded-full" aria-label={`${cards.length} cards in column`}>
              {cards.length}
            </span>
          </div>
        )}
      </div>

      {/* Cards Container */}
      <SortableContext
        items={cards.map((c) => c.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex-1 space-y-3 overflow-y-auto" role="list" aria-label={`Cards in ${column.title}`}>
          {cards.length === 0 && (
            <p className="text-center text-gray-text text-sm py-8 italic">No cards yet</p>
          )}
          {cards.map((card, index) => (
            <div key={card.id} role="listitem">
              <Card
                card={card}
                index={index}
                onDelete={onDeleteCard}
              />
            </div>
          ))}
        </div>
      </SortableContext>

      {/* Add Card Section */}
      <div className="border-t-2 border-gray-300 pt-4" role="region" aria-label="Add card form">
        {isAddingCard ? (
          <div className="space-y-3 bg-white p-3 rounded-lg border-2 border-blue-primary shadow-sm">
            <Input
              type="text"
              placeholder="Card title"
              value={newCardTitle}
              onChange={(e) => {
                setNewCardTitle(e.target.value);
                setTitleError('');
              }}
              maxLength={100}
              error={titleError}
            />
            <textarea
              placeholder="Card details (optional)"
              value={newCardDetails}
              onChange={(e) => setNewCardDetails(e.target.value)}
              maxLength={500}
              className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:outline-none focus:border-blue-primary focus:ring-2 focus:ring-blue-primary/20 text-sm resize-none transition-all duration-200"
              rows={3}
              aria-label="Card details"
            />
            <div className="flex gap-2">
              <Button
                onClick={handleAddCard}
                variant="primary"
                size="sm"
                aria-label="Create and add new card"
              >
                Add Card
              </Button>
              <Button
                onClick={handleAddCardCancel}
                variant="ghost"
                size="sm"
                aria-label="Cancel adding new card"
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <Button
            onClick={() => setIsAddingCard(true)}
            variant="ghost"
            size="sm"
            className="w-full text-blue-primary hover:bg-blue-primary/10 hover:text-blue-primary/80 transition-all duration-200"
            aria-label={`Add new card to ${column.title} column`}
          >
            + Add Card
          </Button>
        )}
      </div>
    </div>
  );
};
