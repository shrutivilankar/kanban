import { renderHook, act } from '@testing-library/react';
import { useBoardState } from '@/hooks/useBoardState';

describe('useBoardState', () => {
  it('reorders cards within the same column', () => {
    const { result } = renderHook(() => useBoardState());

    act(() => {
      result.current.moveCard('card-3', 'col-1', 'col-1', 1);
    });

    expect(result.current.board.columns[0].cardIds).toEqual([
      'card-1',
      'card-3',
      'card-2',
    ]);
  });

  it('moves a card to a different column', () => {
    const { result } = renderHook(() => useBoardState());

    act(() => {
      result.current.moveCard('card-1', 'col-1', 'col-2', 0);
    });

    expect(result.current.board.columns[0].cardIds).toEqual(['card-2', 'card-3']);
    expect(result.current.board.columns[1].cardIds).toEqual([
      'card-1',
      'card-4',
      'card-5',
    ]);
    expect(result.current.board.cards.find((card) => card.id === 'card-1')?.columnId).toBe('col-2');
  });

  it('deletes a card from its column and board', () => {
    const { result } = renderHook(() => useBoardState());

    act(() => {
      result.current.deleteCard('card-2');
    });

    expect(result.current.board.cards.some((card) => card.id === 'card-2')).toBe(false);
    expect(result.current.board.columns[0].cardIds).toEqual(['card-1', 'card-3']);
  });
});
