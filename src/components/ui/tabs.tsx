import { createContext, useContext, type ReactNode } from 'react';

type TabsCtx = { value: string; onValueChange: (v: string) => void };
const Ctx = createContext<TabsCtx>({ value: '', onValueChange: () => {} });

export function Tabs({ value, onValueChange, className = '', children }: { value: string; onValueChange: (v: string) => void; className?: string; children: ReactNode }) {
  return (
    <Ctx.Provider value={{ value, onValueChange }}>
      <div className={className}>{children}</div>
    </Ctx.Provider>
  );
}

export function TabsList({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`inline-flex items-center gap-1 rounded-lg bg-[#162a46] p-1 ${className}`}>
      {children}
    </div>
  );
}

export function TabsTrigger({ value, className = '', children }: { value: string; className?: string; children: ReactNode }) {
  const ctx = useContext(Ctx);
  const active = ctx.value === value;
  return (
    <button
      type="button"
      onClick={() => ctx.onValueChange(value)}
      className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
        active ? 'bg-[#0f1f35] text-white shadow-sm' : 'text-[#94a3b8] hover:text-white'
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, className = '', children }: { value: string; className?: string; children: ReactNode }) {
  const ctx = useContext(Ctx);
  if (ctx.value !== value) return null;
  return <div className={className}>{children}</div>;
}
