import { useEffect, type ReactNode } from 'react';

export function Dialog({ open, onOpenChange, children }: { open: boolean; onOpenChange: (open: boolean) => void; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onOpenChange(false); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onOpenChange]);

  if (!open) return null;
  return <>{children}</>;
}

export function DialogContent({ className = '', children, onClose }: { className?: string; children: ReactNode; onClose?: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative z-50 w-full max-w-lg rounded-xl border border-[#1e3a5f] bg-[#0f1f35] p-6 shadow-2xl max-h-[90vh] overflow-auto ${className}`}>
        {onClose && (
          <button onClick={onClose} className="absolute top-4 right-4 text-[#94a3b8] hover:text-white">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        )}
        {children}
      </div>
    </div>
  );
}

export function DialogHeader({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`mb-4 ${className}`}>{children}</div>;
}

export function DialogTitle({ className = '', children }: { className?: string; children: ReactNode }) {
  return <h2 className={`text-lg font-semibold text-white ${className}`}>{children}</h2>;
}

export function DialogDescription({ className = '', children }: { className?: string; children: ReactNode }) {
  return <p className={`text-sm text-[#94a3b8] ${className}`}>{children}</p>;
}
