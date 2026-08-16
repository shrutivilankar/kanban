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
      className={`flex flex-col h-full bg-gray-100 rounded-lg p-4 gap-4 min-h-screen md:min-h-fit transition-colors ${
        isOver ? 'bg-blue-primary/10 ring-2 ring-blue-primary' : ''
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
              className="w-full px-2 py-1 border-2 border-accent-yellow rounded font-semibold text-navy-dark focus:outline-none focus:ring-2 focus:ring-accent-yellow"
              autoFocus
              maxLength={50}
            />
            {titleError && (
              <p className="text-xs text-red-600">{titleError}</p>
            )}
            <div className="flex gap-2">
              <Button
                onClick={handleTitleSave}
                variant="secondary"
                size="sm"
              >
                Save
              </Button>
              <Button
                onClick={handleTitleCancel}
                variant="ghost"
                size="sm"
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <h2
              onClick={() => setIsEditingTitle(true)}
              className="text-lg font-bold text-navy-dark cursor-pointer hover:text-blue-primary transition-colors"
              title="Click to rename column"
            >
              {column.title}
            </h2>
            <span className="text-xs font-medium text-gray-text bg-white px-2 py-1 rounded">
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
        <div className="flex-1 space-y-3 overflow-y-auto">
          {cards.map((card, index) => (
            <Card
              key={card.id}
              card={card}
              index={index}
              onDelete={onDeleteCard}
            />
          ))}
        </div>
      </SortableContext>

      {/* Add Card Section */}
      <div className="border-t-2 border-gray-300 pt-4">
        {isAddingCard ? (
          <div className="space-y-3 bg-white p-3 rounded-lg border-2 border-blue-primary">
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
              className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:outline-none focus:border-blue-primary focus:ring-2 focus:ring-blue-primary/20 text-sm resize-none"
              rows={3}
            />
            <div className="flex gap-2">
              <Button
                onClick={handleAddCard}
                variant="primary"
                size="sm"
              >
                Add Card
              </Button>
              <Button
                onClick={handleAddCardCancel}
                variant="ghost"
                size="sm"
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
            className="w-full text-blue-primary hover:bg-blue-primary/10"
          >
            + Add Card
          </Button>
        )}
      </div>
    </div>
  );
};
