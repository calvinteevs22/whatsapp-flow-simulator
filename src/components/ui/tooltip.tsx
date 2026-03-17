import type { ReactNode } from 'react';

export function TooltipProvider({ children, delayDuration: _d }: { children: ReactNode; delayDuration?: number }) {
  return <>{children}</>;
}

export function Tooltip({ children }: { children: ReactNode }) {
  return <div className="group relative inline-flex">{children}</div>;
}

export function TooltipTrigger({ asChild: _a, children }: { asChild?: boolean; children: ReactNode }) {
  return <span className="inline-flex">{children}</span>;
}

export function TooltipContent({ children, side: _s, className = '' }: { children: ReactNode; side?: string; className?: string }) {
  return (
    <div
      className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 rounded-md bg-[#0a1628] border border-[#1e3a5f] text-xs text-white whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 ${className}`}
    >
      {children}
    </div>
  );
}
