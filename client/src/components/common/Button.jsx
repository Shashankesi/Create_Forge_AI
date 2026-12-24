import React from 'react';

export const Button = ({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon: Icon,
  iconPosition = 'right',
  className = '',
  onClick,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#6D5AE6] dark:focus:ring-offset-[#11152B] disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98]';

  const variants = {
    primary:
      'bg-gradient-to-r from-[#6D5AE6] to-[#312E81] hover:from-[#7A68F0] hover:to-[#3D3999] text-white shadow-[0_8px_22px_-8px_rgba(109,90,230,0.65)] hover:shadow-[0_12px_28px_-8px_rgba(109,90,230,0.8)] border border-white/10 hover:-translate-y-[1px]',
    secondary:
      'bg-white dark:bg-[#1C2244] hover:bg-[#F5F3FF] dark:hover:bg-[#252D59] text-[#11152B] dark:text-[#F5F3FF] border border-[#6D5AE6]/20 dark:border-[#A78BFA]/25 shadow-sm hover:border-[#6D5AE6]/40',
    outline:
      'border border-[#6D5AE6]/25 dark:border-[#A78BFA]/30 bg-white/60 dark:bg-[#171D3B]/60 backdrop-blur-md hover:bg-white dark:hover:bg-[#212952] text-[#312E81] dark:text-[#E0E7FF] hover:border-[#6D5AE6]/50',
    ghost:
      'bg-transparent hover:bg-[#EDE9FE]/70 dark:hover:bg-[#212952]/70 text-[#433D6B] dark:text-[#C7C4E2] hover:text-[#11152B] dark:hover:text-white',
    danger:
      'bg-rose-600 hover:bg-rose-700 text-white shadow-sm focus:ring-rose-500 border border-transparent',
    success:
      'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm focus:ring-emerald-500 border border-transparent',
  };

  const sizes = {
    xs: 'text-[11px] h-7 px-2.5 gap-1',
    sm: 'text-xs h-9 px-3.5 gap-1.5',
    md: 'text-xs sm:text-sm h-10 px-5 gap-2',
    lg: 'text-sm sm:text-base h-12 px-6 gap-2.5 rounded-2xl',
    icon: 'w-9 h-9 p-0 flex items-center justify-center',
  };

  const iconEl = loading ? (
    <div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin shrink-0" />
  ) : Icon ? (
    <Icon className="w-4 h-4 shrink-0" />
  ) : null;

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${
        sizes[size] || sizes.md
      } ${className}`}
      {...props}
    >
      {iconPosition === 'left' && iconEl}
      {children && <span>{children}</span>}
      {iconPosition === 'right' && iconEl}
    </button>
  );
};
