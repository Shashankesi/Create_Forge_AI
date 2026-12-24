import React from 'react';

export const Input = ({
  label,
  error,
  helperText,
  icon: Icon,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || props.name || Math.random().toString(36).substring(2, 9);

  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-[#312E81] dark:text-[#C4B5FD]"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#76709C] dark:text-[#8B8FB8] pointer-events-none">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <input
          id={inputId}
          className={`w-full text-sm bg-white/90 dark:bg-[#11152B]/80 border rounded-xl px-3.5 py-2.5 text-[#11152B] dark:text-[#F5F3FF] placeholder-[#76709C]/70 dark:placeholder-[#8B8FB8]/70 transition-all focus:outline-none focus:ring-2 focus:ring-[#6D5AE6]/35 focus:border-[#6D5AE6] disabled:opacity-50 disabled:bg-[#F5F3FF] dark:disabled:bg-[#171D3B] ${
            Icon ? 'pl-10' : ''
          } ${
            error
              ? 'border-rose-500 focus:ring-rose-500/30 focus:border-rose-500'
              : 'border-[#6D5AE6]/20 dark:border-[#A78BFA]/25 hover:border-[#6D5AE6]/35 dark:hover:border-[#A78BFA]/40'
          } ${className}`}
          {...props}
        />
      </div>
      {error ? (
        <p className="text-xs text-rose-500 dark:text-rose-400">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-[#76709C] dark:text-[#8B8FB8]">{helperText}</p>
      ) : null}
    </div>
  );
};
