import { type ButtonHTMLAttributes } from 'react';

const variantStyles: Record<string, string> = {
  primary: 'bg-river-red text-white hover:bg-red-700',
  outline: 'border border-slate-300 text-slate-700 hover:border-slate-400',
  ghost: 'text-river-red hover:bg-river-light',
};

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variantStyles;
};

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-semibold transition ${variantStyles[variant]} ${className}`}
    />
  );
}
