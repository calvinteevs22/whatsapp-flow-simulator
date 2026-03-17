import type { HTMLAttributes, ReactNode } from 'react';

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: 'default' | 'secondary' | 'outline';
  children?: ReactNode;
};

export function Badge({ variant = 'default', className = '', children, ...props }: BadgeProps) {
  const variants: Record<string, string> = {
    default: 'bg-[#25D366]/10 text-[#25D366] border-transparent',
    secondary: 'bg-[#162a46] text-[#94a3b8] border-transparent',
    outline: 'bg-transparent text-[#94a3b8] border-[#1e3a5f]',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
