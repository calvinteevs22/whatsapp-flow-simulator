import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'icon';
  children?: ReactNode;
};

export function Button({ variant = 'default', size = 'default', className = '', children, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none';

  const variants: Record<string, string> = {
    default: 'bg-[#25D366] text-white hover:bg-[#1fb855]',
    outline: 'border border-[#1e3a5f] bg-transparent text-[#94a3b8] hover:bg-white/5 hover:text-white',
    ghost: 'bg-transparent text-[#94a3b8] hover:bg-white/5 hover:text-white',
  };

  const sizes: Record<string, string> = {
    default: 'px-4 py-2 text-sm gap-2',
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    icon: 'w-9 h-9',
  };

  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
}
