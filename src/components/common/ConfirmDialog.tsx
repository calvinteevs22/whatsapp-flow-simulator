import { useState } from 'react';
import { X } from 'lucide-react';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Continue',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const [closing, setClosing] = useState(false);

  if (!open && !closing) return null;

  const handleCancel = () => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      onCancel();
    }, 200);
  };

  const handleConfirm = () => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      onConfirm();
    }, 200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className={`absolute inset-0 bg-black/40 ${closing ? 'animate-fade-out' : ''}`}
        onClick={handleCancel}
      />
      <div className={`relative bg-white rounded-xl shadow-xl max-w-sm w-full mx-4 ${closing ? 'animate-slide-down' : 'animate-fade-in'}`}>
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
          <button onClick={handleCancel} className="text-gray-400 hover:text-gray-600">
            <X size={16} />
          </button>
        </div>
        <p className="px-4 text-sm text-gray-600">{message}</p>
        <div className="flex gap-2 px-4 py-4 justify-end">
          <button
            onClick={handleCancel}
            className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {cancelLabel}
          </button>
          <button
            onClick={handleConfirm}
            className="px-3 py-1.5 text-sm bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
