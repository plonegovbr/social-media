import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { ConfirmModal } from './ConfirmModal';

const PROPS = {
  header: 'GitHub',
  content: 'Remove this entry from the list?',
};

describe('ConfirmModal', () => {
  it('asks the question as an alert dialog, with its heading and what is lost', () => {
    render(
      <ConfirmModal open {...PROPS} onCancel={vi.fn()} onConfirm={vi.fn()} />,
    );
    const dialog = screen.getByRole('alertdialog', { name: 'GitHub' });
    expect(dialog).toHaveTextContent('Remove this entry from the list?');
  });

  it('confirms with the destructive button', async () => {
    const onConfirm = vi.fn();
    render(
      <ConfirmModal open {...PROPS} onCancel={vi.fn()} onConfirm={onConfirm} />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it('cancels with the other button', async () => {
    const onCancel = vi.fn();
    const onConfirm = vi.fn();
    render(
      <ConfirmModal
        open
        {...PROPS}
        onCancel={onCancel}
        onConfirm={onConfirm}
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onCancel).toHaveBeenCalledOnce();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('cancels when dismissed with the Escape key', async () => {
    const onCancel = vi.fn();
    render(
      <ConfirmModal open {...PROPS} onCancel={onCancel} onConfirm={vi.fn()} />,
    );
    await userEvent.keyboard('{Escape}');
    expect(onCancel).toHaveBeenCalled();
  });

  it('is not shown when it is not open', async () => {
    render(
      <ConfirmModal
        open={false}
        {...PROPS}
        onCancel={vi.fn()}
        onConfirm={vi.fn()}
      />,
    );
    await waitFor(() => {
      expect(screen.queryByRole('alertdialog')).toBeNull();
    });
  });

  it('has no accessibility violations', async () => {
    render(
      <ConfirmModal open {...PROPS} onCancel={vi.fn()} onConfirm={vi.fn()} />,
    );
    const dialog = screen.getByRole('alertdialog');
    expect((await axe(dialog)).violations).toEqual([]);
  });
});
