import { forwardRef, type InputHTMLAttributes } from 'react';

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { className?: string }>(
  ({ className = '', ...props }, ref) => (
    <input
      ref={ref}
      className={`w-full rounded-lg border border-[#1e3a5f] bg-[#162a46] px-3 py-2 text-sm text-white placeholder:text-[#94a3b8]/50 focus:outline-none focus:ring-2 focus:ring-[#25D366]/30 focus:border-[#25D366]/50 ${className}`}
      {...props}
    />
  )
);
Input.displayName = 'Input';
