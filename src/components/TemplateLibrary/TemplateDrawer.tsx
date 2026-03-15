import { useState } from 'react';
import { X } from 'lucide-react';
import TemplateLibrary from './TemplateLibrary';

interface TemplateDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function TemplateDrawer({ open, onClose }: TemplateDrawerProps) {
  const [closing, setClosing] = useState(false);

  if (!open && !closing) return null;

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      onClose();
    }, 250);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/30 ${closing ? 'animate-fade-out' : ''}`}
        onClick={handleClose}
      />

      {/* Drawer */}
      <div className={`relative w-[420px] max-w-full h-full bg-white shadow-2xl flex flex-col ${closing ? 'animate-slide-out-right' : 'animate-slide-in-right'}`}>
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 shrink-0">
          <h2 className="font-semibold text-gray-900 text-sm">Template Library</h2>
          <button
            onClick={handleClose}
            className="w-7 h-7 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500 transition-colors"
          >
            <X size={16} />
          </button>
        </div>
        <div className="flex-1 overflow-hidden">
          <TemplateLibrary />
        </div>
      </div>
    </div>
  );
}
