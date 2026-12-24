import React from 'react';

/**
 * GlassCard
 * Premium translucent card with soft violet/lavender border accents,
 * hover elevation, and balanced Light / Dark mode depth.
 */
export const GlassCard = ({
  children,
  className = '',
  hover = true,
  glow = false,
  onClick,
  ...props
}) => {
  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl bg-white/75 dark:bg-[#171D3B]/70 backdrop-blur-xl border border-[#6D5AE6]/15 dark:border-[#A78BFA]/20 shadow-[0_8px_28px_-14px_rgba(49,46,129,0.14)] dark:shadow-[0_14px_38px_-16px_rgba(4,6,18,0.65)] transition-all duration-300 ${
        hover
          ? 'hover:shadow-[0_18px_40px_-14px_rgba(109,90,230,0.22)] dark:hover:shadow-[0_20px_46px_-14px_rgba(109,90,230,0.3)] hover:border-[#6D5AE6]/35 dark:hover:border-[#A78BFA]/45 hover:-translate-y-0.5'
          : ''
      } ${
        glow
          ? 'before:absolute before:inset-0 before:bg-gradient-to-br before:from-[#6D5AE6]/10 before:via-[#F5D0FE]/8 before:to-[#67E8F9]/6 before:pointer-events-none'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
