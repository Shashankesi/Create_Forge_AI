import React, { useState, useRef } from 'react';
import { MoveHorizontal, Sparkles, Layers, Image as ImageIcon } from 'lucide-react';
import { IllustrationFrame } from '../common/IllustrationFrame';
import { useLanguage } from '../../context/LanguageContext';

/**
 * BeforeAfterSlider — Refine Section Visual Showcase
 * Defaults to the full 16:9 hand-painted Background Remover artwork (`feature-background-remover.jpg`)
 * with an instant toggle to an interactive draggable Before / After cutout comparison demo.
 */
export const BeforeAfterSlider = () => {
  const { t } = useLanguage();
  const [mode, setMode] = useState('artwork'); // 'artwork' | 'compare'
  const [position, setPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const updatePosition = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(8, Math.min(92, raw)));
  };

  const handlePointerDown = (e) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const SubjectArtwork = ({ isolated = false }) => (
    <div className="relative flex items-center justify-center w-full h-full select-none pointer-events-none">
      <svg viewBox="0 0 360 280" className="w-[74%] max-w-[310px] h-auto" aria-hidden="true">
        <defs>
          <linearGradient id="crystalMain" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67E8F9" />
            <stop offset="48%" stopColor="#6955E8" />
            <stop offset="100%" stopColor="#27205C" />
          </linearGradient>
          <linearGradient id="crystalFacet" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F5D0FE" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.28" />
          </linearGradient>
          <filter id="subjectShadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#27205C" floodOpacity="0.35" />
          </filter>
        </defs>
        <g filter={isolated ? 'url(#subjectShadow)' : undefined}>
          <polygon points="180,32 262,118 228,236 132,236 98,118" fill="url(#crystalMain)" />
          <polygon points="180,32 262,118 180,148 98,118" fill="url(#crystalFacet)" />
          <polygon points="180,148 228,236 132,236" fill="#11152B" fillOpacity="0.26" />
          <polygon points="180,32 222,126 180,148" fill="#FFFFFF" fillOpacity="0.32" />
          <ellipse
            cx="180"
            cy="158"
            rx="108"
            ry="26"
            fill="none"
            stroke="#67E8F9"
            strokeWidth="4"
            strokeLinecap="round"
            transform="rotate(-14 180 158)"
            strokeOpacity="0.88"
          />
          <path d="M275 68 L279 79 L290 83 L279 87 L275 98 L271 87 L260 83 L271 79 Z" fill="#F5D0FE" />
          <path d="M84 188 L87 195 L94 198 L87 201 L84 208 L81 201 L74 198 L81 195 Z" fill="#67E8F9" />
        </g>
      </svg>
    </div>
  );

  return (
    <div className="space-y-3.5">
      {/* Mode Switcher */}
      <div className="flex items-center justify-between gap-3 px-1">
        <div className="inline-flex items-center p-1 rounded-full bg-white/75 dark:bg-[#171D3B]/80 border border-[#6955E8]/18 dark:border-[#C4B5FD]/22 backdrop-blur-md text-xs">
          <button
            type="button"
            onClick={() => setMode('artwork')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-semibold transition-all ${
              mode === 'artwork'
                ? 'bg-gradient-to-r from-[#6955E8] to-[#27205C] text-white shadow-sm'
                : 'text-[#433D6B] dark:text-[#C7C4E2] hover:text-[#11152B] dark:hover:text-white'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>{t('refineTabArtwork')}</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('compare')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-semibold transition-all ${
              mode === 'compare'
                ? 'bg-gradient-to-r from-[#6955E8] to-[#27205C] text-white shadow-sm'
                : 'text-[#433D6B] dark:text-[#C7C4E2] hover:text-[#11152B] dark:hover:text-white'
            }`}
          >
            <MoveHorizontal className="w-3.5 h-3.5" />
            <span>{t('refineTabCompare')}</span>
          </button>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium text-[#76709C] dark:text-[#C7C4E2]">
          <Sparkles className="w-3.5 h-3.5 text-[#6955E8] dark:text-[#67E8F9]" />
          {mode === 'artwork' ? t('refineHintArtwork') : t('refineHintCompare')}
        </span>
      </div>

      {mode === 'artwork' ? (
        <IllustrationFrame
          slot="featureBgRemover"
          alt="Hand-painted illustration demonstrating clean PNG cutout background removal"
          aspectClass="aspect-[16/9]"
          variant="desk"
        />
      ) : (
        <div className="space-y-3">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-[#6955E8]/25 dark:border-[#C4B5FD]/30 shadow-[0_22px_54px_-18px_rgba(39,32,92,0.28)] dark:shadow-[0_26px_64px_-20px_rgba(4,6,18,0.8)] cursor-ew-resize select-none touch-none"
          >
            {/* Right/Bottom Layer: Clean Transparent Cutout */}
            <div className="absolute inset-0 bg-checkered flex items-center justify-center">
              <SubjectArtwork isolated />
            </div>

            {/* Left/Top Layer: Original Painted Scene */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#27205C] via-[#6955E8] to-[#F5D0FE]">
                <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-[#67E8F9]/35 blur-3xl" />
                <div className="absolute bottom-0 right-10 w-72 h-40 rounded-full bg-[#11152B]/40 blur-2xl" />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#11152B]/45 to-transparent" />
                <SubjectArtwork />
              </div>
            </div>

            {/* Divider Line & Handle */}
            <div
              className="absolute inset-y-0 z-20 w-0.5 bg-white shadow-[0_0_16px_rgba(255,255,255,0.9)] pointer-events-none"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white text-[#27205C] shadow-xl border border-[#C4B5FD] flex items-center justify-center">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>

            <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#11152B]/75 text-white backdrop-blur-md border border-white/20">
              <Layers className="w-3 h-3 text-[#C4B5FD]" />
              {t('refineOriginal')}
            </span>
            <span className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/90 dark:bg-[#11152B]/85 text-[#27205C] dark:text-[#67E8F9] backdrop-blur-md border border-[#6955E8]/20 dark:border-[#67E8F9]/30">
              <Sparkles className="w-3 h-3" />
              {t('refineTransparent')}
            </span>
          </div>

          <div className="flex items-center justify-end gap-3 px-1">
            <input
              type="range"
              min={8}
              max={92}
              value={Math.round(position)}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-label="Compare original and background removed image"
              className="w-32 sm:w-40 accent-[#6955E8] cursor-pointer"
            />
          </div>
        </div>
      )}
    </div>
  );
};
