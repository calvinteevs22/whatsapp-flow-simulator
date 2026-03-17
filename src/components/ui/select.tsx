import { createContext, useContext, useState, useRef, useEffect, type ReactNode } from 'react';

type SelectCtx = {
  value: string;
  onValueChange: (v: string) => void;
  open: boolean;
  setOpen: (o: boolean) => void;
  displayLabel: string;
  setDisplayLabel: (l: string) => void;
};

const Ctx = createContext<SelectCtx>({
  value: '', onValueChange: () => {}, open: false, setOpen: () => {},
  displayLabel: '', setDisplayLabel: () => {},
});

export function Select({ value, onValueChange, children }: { value: string; onValueChange: (v: string) => void; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [displayLabel, setDisplayLabel] = useState('');
  return (
    <Ctx.Provider value={{ value, onValueChange: (v) => { onValueChange(v); setOpen(false); }, open, setOpen, displayLabel, setDisplayLabel }}>
      <div className="relative">{children}</div>
    </Ctx.Provider>
  );
}

export function SelectTrigger({ className = '', children }: { className?: string; children: ReactNode }) {
  const { open, setOpen } = useContext(Ctx);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open, setOpen]);

  return (
    <div ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center justify-between rounded-lg border border-[#1e3a5f] bg-[#162a46] px-3 py-2 text-sm text-white ${className}`}
      >
        {children}
        <svg className={`ml-2 h-4 w-4 shrink-0 text-[#94a3b8] transition-transform ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
    </div>
  );
}

export function SelectContent({ children }: { children: ReactNode }) {
  const { open } = useContext(Ctx);
  if (!open) return null;
  return (
    <div className="absolute z-50 mt-1 w-full rounded-lg border border-[#1e3a5f] bg-[#0f1f35] shadow-xl max-h-60 overflow-auto">
      {children}
    </div>
  );
}

export function SelectItem({ value, children }: { value: string; children: ReactNode }) {
  const ctx = useContext(Ctx);
  const selected = ctx.value === value;

  useEffect(() => {
    if (selected && typeof children === 'string') {
      ctx.setDisplayLabel(children);
    }
  }, [selected, children, ctx]);

  return (
    <button
      type="button"
      onClick={() => {
        ctx.onValueChange(value);
        if (typeof children === 'string') ctx.setDisplayLabel(children);
      }}
      className={`w-full text-left px-3 py-2 text-sm hover:bg-white/5 transition-colors ${selected ? 'text-[#25D366] bg-[#25D366]/5' : 'text-white'}`}
    >
      {children}
    </button>
  );
}

export function SelectValue({ placeholder }: { placeholder?: string }) {
  const { value, displayLabel } = useContext(Ctx);
  return (
    <span className={value ? 'text-white' : 'text-[#94a3b8]/50'}>
      {value ? (displayLabel || value) : placeholder}
    </span>
  );
}
