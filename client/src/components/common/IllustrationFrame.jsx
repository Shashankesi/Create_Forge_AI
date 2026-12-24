import React from 'react';
import { ImagePlus, Sparkles } from 'lucide-react';
import { getIllustration, ILLUSTRATION_SLOTS } from '../../assets/illustrations';

/**
 * Hand-painted atmospheric placeholder backdrop (subtle layered clouds & hills)
 * shown ONLY until the user drops their own Ghibli-inspired asset into
 * `client/src/assets/illustrations/`.
 */
const AtmosphericBackdrop = ({ variant = 'horizon' }) => {
  if (variant === 'desk') {
    return (
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-90"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="deskSky" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E0E7FF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#F5D0FE" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="deskGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#6D5AE6" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#deskSky)" className="dark:opacity-25" />
        <circle cx="620" cy="140" r="150" fill="url(#deskGlow)" />
        <path
          d="M0 440 Q200 370 420 420 T800 390 L800 600 L0 600 Z"
          fill="#312E81"
          fillOpacity="0.12"
        />
        <path
          d="M0 500 Q260 445 520 490 T800 470 L800 600 L0 600 Z"
          fill="#6D5AE6"
          fillOpacity="0.16"
        />
        <ellipse cx="200" cy="140" rx="110" ry="34" fill="#FFFFFF" fillOpacity="0.55" />
        <ellipse cx="255" cy="130" rx="70" ry="26" fill="#FFFFFF" fillOpacity="0.45" />
      </svg>
    );
  }

  if (variant === 'gallery') {
    return (
      <svg
        viewBox="0 0 1200 675"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-95"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="galSky" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#312E81" stopOpacity="0.18" />
            <stop offset="45%" stopColor="#A78BFA" stopOpacity="0.28" />
            <stop offset="80%" stopColor="#F5D0FE" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#67E8F9" stopOpacity="0.28" />
          </linearGradient>
        </defs>
        <rect width="1200" height="675" fill="url(#galSky)" />
        <circle cx="960" cy="160" r="190" fill="#67E8F9" fillOpacity="0.2" />
        <circle cx="240" cy="480" r="220" fill="#6D5AE6" fillOpacity="0.18" />
        <path
          d="M0 520 C240 420, 480 560, 740 470 C960 390, 1080 460, 1200 430 L1200 675 L0 675 Z"
          fill="#6D5AE6"
          fillOpacity="0.14"
        />
        <path
          d="M0 590 C280 510, 560 610, 860 540 C1020 500, 1120 530, 1200 520 L1200 675 L0 675 Z"
          fill="#312E81"
          fillOpacity="0.18"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 1000 625"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full opacity-95"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cfHorizonSky" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E0E7FF" stopOpacity="0.9" />
          <stop offset="48%" stopColor="#C4B5FD" stopOpacity="0.55" />
          <stop offset="85%" stopColor="#F5D0FE" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#67E8F9" stopOpacity="0.32" />
        </linearGradient>
        <radialGradient id="cfMoonGlow" cx="72%" cy="28%" r="36%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#F5D0FE" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1000" height="625" fill="url(#cfHorizonSky)" className="dark:opacity-30" />
      <rect width="1000" height="625" fill="url(#cfMoonGlow)" />
      {/* Soft clouds */}
      <ellipse cx="220" cy="180" rx="130" ry="38" fill="#FFFFFF" fillOpacity="0.52" />
      <ellipse cx="285" cy="166" rx="85" ry="30" fill="#FFFFFF" fillOpacity="0.45" />
      <ellipse cx="780" cy="210" rx="120" ry="34" fill="#FFFFFF" fillOpacity="0.42" />
      {/* Gentle rolling hills */}
      <path
        d="M0 440 Q220 340 480 410 T1000 370 L1000 625 L0 625 Z"
        fill="#6D5AE6"
        fillOpacity="0.16"
      />
      <path
        d="M0 495 Q280 420 560 475 T1000 445 L1000 625 L0 625 Z"
        fill="#312E81"
        fillOpacity="0.18"
      />
      <path
        d="M0 545 Q320 495 660 540 T1000 520 L1000 625 L0 625 Z"
        fill="#11152B"
        fillOpacity="0.12"
      />
    </svg>
  );
};

/**
 * IllustrationFrame — Centralized replaceable artwork container.
 * Automatically renders the user's custom image when dropped into
 * `client/src/assets/illustrations/<filename>`, otherwise displays an
 * atmospheric placeholder showing the exact asset filename & aspect ratio.
 */
export const IllustrationFrame = ({
  slot,
  alt,
  aspectClass,
  objectFit = 'cover',
  variant = 'horizon',
  compact = false,
  priority = false,
  className = '',
  children,
}) => {
  const meta =
    typeof slot === 'string'
      ? ILLUSTRATION_SLOTS[slot] || {
          key: slot,
          filename: `${slot}.webp`,
          label: slot,
          hint: 'Place illustration in src/assets/illustrations/',
          aspect: 'aspect-[16/10]',
        }
      : slot;

  const assetUrl = getIllustration(meta.key);
  const ratioClass = aspectClass || meta.aspect || 'aspect-[16/9]';

  return (
    <div
      className={`relative w-full ${ratioClass} overflow-hidden rounded-3xl border border-[#6955E8]/20 dark:border-[#C4B5FD]/25 ring-1 ring-inset ring-white/40 dark:ring-white/10 bg-gradient-to-br from-[#F4F1FF] via-[#DCE5FF]/70 to-[#F5D0FE]/45 dark:from-[#171D3B] dark:via-[#1E234A] dark:to-[#27205C]/60 shadow-[0_22px_54px_-18px_rgba(39,32,92,0.28)] dark:shadow-[0_26px_64px_-20px_rgba(4,6,18,0.8)] group ${className}`}
    >
      {assetUrl ? (
        <>
          <img
            src={assetUrl}
            alt={alt || meta.label}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className={`w-full h-full ${
              objectFit === 'contain' ? 'object-contain p-3' : 'object-cover object-center'
            } transition-transform duration-700 ease-out group-hover:scale-[1.025]`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl shadow-[inset_0_0_0_1px_rgba(255,255,255,0.22)] dark:shadow-[inset_0_0_40px_rgba(17,21,43,0.24)]"
          />
        </>
      ) : (
        <>
          <AtmosphericBackdrop variant={variant} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11152B]/15 via-transparent to-white/25 dark:from-[#11152B]/60 dark:to-transparent pointer-events-none" />

          {/* Subtle shimmer line */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden"
          >
            <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg] animate-shimmer" />
          </div>

          {/* Discreet replaceable-asset indicator */}
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-4 sm:px-6">
            <div
              className={`glass-chip rounded-2xl border border-[#6D5AE6]/25 dark:border-[#A78BFA]/30 shadow-sm ${
                compact ? 'px-3.5 py-2.5 max-w-[240px]' : 'px-5 py-4 max-w-sm'
              } space-y-1.5`}
            >
              <div className="inline-flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6D5AE6] dark:text-[#C4B5FD]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Illustration Slot</span>
              </div>
              <p
                className={`font-display font-bold text-[#11152B] dark:text-[#F5F3FF] leading-snug ${
                  compact ? 'text-xs' : 'text-sm sm:text-base'
                }`}
              >
                {meta.label}
              </p>
              {!compact && (
                <p className="text-[11px] sm:text-xs text-[#433D6B] dark:text-[#C7C4E2] leading-relaxed">
                  {meta.hint}
                </p>
              )}
              <div className="inline-flex items-center gap-1.5 pt-1 text-[10px] font-mono text-[#312E81] dark:text-[#67E8F9] bg-[#E0E7FF]/70 dark:bg-[#11152B]/70 px-2.5 py-1 rounded-full border border-[#6D5AE6]/15 dark:border-[#67E8F9]/25">
                <ImagePlus className="w-3 h-3 shrink-0" />
                <span className="truncate max-w-[210px]">{meta.filename}</span>
              </div>
            </div>
          </div>
        </>
      )}

      {children}
    </div>
  );
};
