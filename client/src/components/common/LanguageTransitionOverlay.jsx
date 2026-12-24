import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BURST_PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const dist = 68 + (i % 3) * 34;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
    size: i % 3 === 0 ? 7 : i % 2 === 0 ? 5 : 4,
    color:
      i % 3 === 0
        ? 'bg-[#67E8F9]'
        : i % 3 === 1
        ? 'bg-[#C4B5FD]'
        : 'bg-[#F5D0FE]',
  };
});

/**
 * Signature LanguageTransitionOverlay
 * - Switching to Hinglish plays the full cinematic ENGLISH + हिन्दी → HINGLISH merge sequence (~1.25s).
 * - Switching to Hindi or English plays a gentle crossfade reveal (~0.48s).
 */
export const LanguageTransitionOverlay = ({ transition }) => {
  const isHinglish = transition?.to === 'hinglish';

  return (
    <AnimatePresence>
      {transition && (
        <motion.div
          key={transition.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center overflow-hidden"
        >
          {/* Soft atmospheric backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHinglish ? 1 : 0.72 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="absolute inset-0 bg-[#11152B]/65 dark:bg-[#090C1C]/75 backdrop-blur-md"
          />

          {isHinglish ? (
            <div className="relative flex items-center justify-center w-full max-w-xl h-44">
              {/* Glowing central merge aura */}
              <motion.div
                initial={{ scale: 0.2, opacity: 0 }}
                animate={{ scale: [0.2, 1.5, 1.1], opacity: [0, 0.85, 0] }}
                transition={{ duration: 1.15, times: [0, 0.45, 1], ease: [0.22, 1, 0.36, 1] }}
                className="absolute w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(105,85,232,0.75)_0%,rgba(103,232,249,0.45)_48%,transparent_75%)] blur-2xl"
              />

              {/* ENGLISH gliding in from left */}
              <motion.span
                initial={{ x: -170, opacity: 0, scale: 0.9, rotateY: -22 }}
                animate={{
                  x: [-170, -12, 0],
                  opacity: [0, 1, 0],
                  scale: [0.9, 1.04, 0.45],
                  rotateY: [-22, 0, 18],
                }}
                transition={{ duration: 0.62, times: [0, 0.62, 1], ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 800 }}
                className="absolute font-display text-3xl sm:text-5xl font-black tracking-tight text-white drop-shadow-[0_0_24px_rgba(139,92,246,0.9)]"
              >
                ENGLISH
              </motion.span>

              {/* हिन्दी gliding in from right */}
              <motion.span
                initial={{ x: 170, opacity: 0, scale: 0.9, rotateY: 22 }}
                animate={{
                  x: [170, 12, 0],
                  opacity: [0, 1, 0],
                  scale: [0.9, 1.04, 0.45],
                  rotateY: [22, 0, -18],
                }}
                transition={{ duration: 0.62, times: [0, 0.62, 1], ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformPerspective: 800,
                  fontFamily: "'Noto Sans Devanagari', sans-serif",
                }}
                className="absolute text-3xl sm:text-5xl font-extrabold text-[#67E8F9] drop-shadow-[0_0_24px_rgba(103,232,249,0.95)]"
              >
                हिन्दी
              </motion.span>

              {/* Particle burst on merge */}
              {BURST_PARTICLES.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  animate={{
                    x: [0, p.x],
                    y: [0, p.y],
                    scale: [0, 1.2, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    delay: 0.46,
                    duration: 0.68,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ width: p.size, height: p.size }}
                  className={`absolute rounded-full ${p.color} shadow-[0_0_12px_currentColor]`}
                />
              ))}

              {/* Final glowing HINGLISH wordmark */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0, y: 8 }}
                animate={{ scale: [0.5, 1.08, 1], opacity: [0, 1, 1], y: [8, 0, 0] }}
                exit={{ scale: 1.05, opacity: 0 }}
                transition={{ delay: 0.46, duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center gap-2"
              >
                <span className="font-display text-4xl sm:text-6xl font-black tracking-tight bg-gradient-to-r from-[#C4B5FD] via-[#FFFFFF] to-[#67E8F9] bg-clip-text text-transparent drop-shadow-[0_0_32px_rgba(105,85,232,0.85)]">
                  HINGLISH
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5D0FE]">
                  English + हिन्दी · Connected
                </span>
              </motion.div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center gap-1.5"
            >
              <span
                style={
                  transition.to === 'hi'
                    ? { fontFamily: "'Noto Sans Devanagari', sans-serif" }
                    : undefined
                }
                className="font-display text-3xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-[#C4B5FD] via-white to-[#67E8F9] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(105,85,232,0.75)]"
              >
                {transition.to === 'hi' ? 'हिन्दी' : 'ENGLISH'}
              </span>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
