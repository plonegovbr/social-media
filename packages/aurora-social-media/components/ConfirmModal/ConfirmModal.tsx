/**
 * Asking before something destructive, in the page rather than over it.
 *
 * The question is always the same shape: a heading, what is about to be lost,
 * and two buttons where the destructive one is the one that looks
 * destructive. It is an alert dialog, so a screen reader announces it at once.
 * @module components/ConfirmModal
 */
import { useTranslation } from 'react-i18next';
import { Button, Dialog, Heading, Modal } from '@plone/quanta';

export interface ConfirmModalProps {
  /** Whether the question is being asked. */
  open: boolean;
  /** The heading, which names the thing rather than the action. */
  header: string;
  /** What is about to happen, and what cannot be undone about it. */
  content: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmModal({
  open,
  header,
  content,
  onCancel,
  onConfirm,
}: ConfirmModalProps) {
  const { t } = useTranslation();

  return (
    <Modal
      isOpen={open}
      isDismissable
      onOpenChange={(isOpen) => {
        if (!isOpen) onCancel();
      }}
    >
      <Dialog role="alertdialog" className="w-full max-w-md">
        <Heading slot="title" className="text-lg font-medium">
          {header}
        </Heading>
        <p className="mt-2 text-quanta-iron">{content}</p>
        <div className="mt-6 flex justify-end gap-2">
          <Button
            type="button"
            variant="neutral"
            data-action="cancel"
            onPress={onCancel}
          >
            {t('confirmModal.cancel', { defaultValue: 'Cancel' })}
          </Button>
          <Button
            type="button"
            variant="destructive"
            data-action="confirm"
            onPress={onConfirm}
          >
            {t('confirmModal.confirm', { defaultValue: 'Delete' })}
          </Button>
        </div>
      </Dialog>
    </Modal>
  );
}

export default ConfirmModal;
