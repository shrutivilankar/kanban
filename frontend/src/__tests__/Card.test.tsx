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
    expect(screen.getByText('Delete?')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cancel delete' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Confirm delete card' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Confirm delete card' }));

    expect(onDelete).toHaveBeenCalledWith('card-1');
  });
});
