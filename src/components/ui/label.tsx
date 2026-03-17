import type { LabelHTMLAttributes, ReactNode } from 'react';

export function Label({ className = '', children, ...props }: LabelHTMLAttributes<HTMLLabelElement> & { children?: ReactNode }) {
  return (
    <label className={`text-xs font-semibold text-[#94a3b8] ${className}`} {...props}>
      {children}
    </label>
  );
}
