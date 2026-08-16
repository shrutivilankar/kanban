import { render, screen, fireEvent } from '@testing-library/react';
import { Card } from '@/components/Card';

describe('Card', () => {
  it('shows an in-app confirmation instead of using the browser confirm dialog', () => {
    const onDelete = vi.fn();
    const onParentClick = vi.fn();
    const onParentPointerDown = vi.fn();

    render(
      <div onPointerDown={onParentPointerDown} onClick={onParentClick}>
        <Card
          card={{
            id: 'card-1',
            title: 'Sample task',
            details: 'Sample details',
            columnId: 'col-1',
          }}
          onDelete={onDelete}
        />
      </div>
    );

    const deleteButton = screen.getByTitle('Delete card');

    fireEvent.pointerDown(deleteButton);
    fireEvent.click(deleteButton);

    expect(onParentPointerDown).not.toHaveBeenCalled();
    expect(onParentClick).not.toHaveBeenCalled();
    expect(screen.getByText('Delete this card?')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

    expect(onDelete).toHaveBeenCalledWith('card-1');
  });
});
