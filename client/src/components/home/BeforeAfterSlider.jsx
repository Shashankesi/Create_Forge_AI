import React, { useState, useRef } from 'react';
import { MoveHorizontal, Sparkles, Layers } from 'lucide-react';
import { getIllustration } from '../../assets/illustrations';

/**
 * Interactive Before / After Comparison Slider
 * Showcases Background Removal with smooth dragging, keyboard accessibility,
 * and automatic support for `feature-background-remover.webp`.
 */
export const BeforeAfterSlider = () => {
  const [position, setPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const customCutout = getIllustration('feature-background-remover');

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

  // Stylized floating studio object rendered identically in both layers
  const SubjectArtwork = ({ isolated = false }) => (
    <div className="relative flex items-center justify-center w-full h-full select-none pointer-events-none">
      {customCutout ? (
        <img
          src={customCutout}
          alt={isolated ? 'Isolated transparent cutout preview' : 'Original artwork before background removal'}
          className={`max-h-[82%] max-w-[78%] object-contain transition-all ${
            isolated ? 'drop-shadow-[0_24px_38px_rgba(49,46,129,0.35)]' : ''
          }`}
        />
      ) : (
        <svg viewBox="0 0 360 280" className="w-[78%] max-w-[330px] h-auto" aria-hidden="true">
          <defs>
            <linearGradient id="crystalMain" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#67E8F9" />
              <stop offset="48%" stopColor="#6D5AE6" />
              <stop offset="100%" stopColor="#312E81" />
            </linearGradient>
            <linearGradient id="crystalFacet" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F5D0FE" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.25" />
            </linearGradient>
            <filter id="subjectShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#312E81" floodOpacity="0.35" />
            </filter>
          </defs>
          <g filter={isolated ? 'url(#subjectShadow)' : undefined}>
            {/* Floating geometric studio sculpture */}
            <polygon points="180,32 262,118 228,236 132,236 98,118" fill="url(#crystalMain)" />
            <polygon points="180,32 262,118 180,148 98,118" fill="url(#crystalFacet)" />
            <polygon points="180,148 228,236 132,236" fill="#11152B" fillOpacity="0.26" />
            <polygon points="180,32 222,126 180,148" fill="#FFFFFF" fillOpacity="0.32" />
            {/* Orbiting ring */}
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
              strokeOpacity="0.85"
            />
            {/* Spark stars */}
            <path d="M275 68 L279 79 L290 83 L279 87 L275 98 L271 87 L260 83 L271 79 Z" fill="#F5D0FE" />
            <path d="M84 188 L87 195 L94 198 L87 201 L84 208 L81 201 L74 198 L81 195 Z" fill="#67E8F9" />
          </g>
        </svg>
      )}
    </div>
  );

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border border-[#6D5AE6]/25 dark:border-[#A78BFA]/30 shadow-glass-light dark:shadow-glass-dark cursor-ew-resize select-none touch-none"
      >
        {/* Right/Bottom Layer: Clean Transparent Cutout (Checkerboard) */}
        <div className="absolute inset-0 bg-checkered flex items-center justify-center">
          <SubjectArtwork isolated />
        </div>

        {/* Left/Top Layer: Original Painted Background Scene */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#312E81] via-[#6D5AE6] to-[#F5D0FE]">
            <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-[#67E8F9]/35 blur-3xl" />
            <div className="absolute bottom-0 right-10 w-72 h-40 rounded-full bg-[#11152B]/40 blur-2xl" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#11152B]/45 to-transparent" />
            <SubjectArtwork />
          </div>
        </div>

        {/* Divider Line & Draggable Handle */}
        <div
          className="absolute inset-y-0 z-20 w-0.5 bg-white shadow-[0_0_16px_rgba(255,255,255,0.9)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white text-[#312E81] shadow-xl border border-[#C4B5FD] flex items-center justify-center">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* Corner Labels */}
        <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#11152B]/70 text-white backdrop-blur-md border border-white/20">
          <Layers className="w-3 h-3 text-[#C4B5FD]" />
          Original
        </span>
        <span className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/85 dark:bg-[#11152B]/80 text-[#312E81] dark:text-[#67E8F9] backdrop-blur-md border border-[#6D5AE6]/20 dark:border-[#67E8F9]/30">
          <Sparkles className="w-3 h-3" />
          Transparent PNG
        </span>
      </div>

      {/* Accessible Range Control */}
      <div className="flex items-center justify-between gap-4 px-1">
        <span className="text-[11px] font-medium text-[#76709C] dark:text-[#8B8FB8]">
          Drag handle to compare background removal
        </span>
        <input
          type="range"
          min={8}
          max={92}
          value={Math.round(position)}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare original and background removed image"
          className="w-28 sm:w-36 accent-[#6D5AE6] cursor-pointer"
        />
      </div>
    </div>
  );
};
