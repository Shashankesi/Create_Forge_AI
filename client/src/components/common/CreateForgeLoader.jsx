import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreateForgeMark } from '../brand/CreateForgeMark';

/**
 * Reusable CreateForgeLoader
 * Variants: 'ai' | 'inline' | 'button' | 'page' | 'skeleton'
 */
export const CreateForgeLoader = ({
  variant = 'ai',
  title = 'CreateForge is creating',
  messages = [
    'Preparing your prompt',
    'Creating visual composition',
    'Refining fine details',
    'Finishing output',
  ],
  className = '',
  type = 'article', // 'article' | 'titles' | 'image' | 'background'
}) => {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    if (!messages || messages.length <= 1) return;
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % messages.length);
    }, 1800);
    return () => clearInterval(interval);
  }, [messages]);

  if (variant === 'button') {
    return (
      <div className="flex items-center gap-2" role="status" aria-busy="true">
        <CreateForgeMark size={16} animate={true} />
        <span className="text-xs font-medium">{title}…</span>
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <div className="inline-flex items-center gap-2 text-xs text-[#433D6B] dark:text-[#C4B5FD]" role="status" aria-busy="true">
        <CreateForgeMark size={14} animate={true} />
        <span>{messages[msgIndex] || title}</span>
      </div>
    );
  }

  if (variant === 'page') {
    return (
      <div
        className="min-h-[60vh] flex flex-col items-center justify-center p-8 space-y-5 text-center"
        role="status"
        aria-busy="true"
      >
        <div className="relative flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.35, 0.1, 0.35] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-20 h-20 rounded-3xl bg-gradient-to-br from-[#6955E8] to-[#67E8F9] blur-lg"
          />
          <div className="relative w-16 h-16 rounded-2xl glass-panel flex items-center justify-center shadow-[0_12px_32px_-8px_rgba(105,85,232,0.45)]">
            <CreateForgeMark size={32} animate={true} variant="glow" />
          </div>
        </div>
        <p className="text-xs sm:text-sm font-medium text-[#433D6B] dark:text-[#C4B5FD]">
          {title}
        </p>
      </div>
    );
  }

  const shimmer =
    'relative overflow-hidden bg-[#DCE5FF]/55 dark:bg-[#27205C]/45 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/55 dark:before:via-[#C4B5FD]/15 before:to-transparent before:animate-shimmer';

  return (
    <div
      className={`w-full flex-1 flex flex-col items-center justify-center p-6 sm:p-10 space-y-6 text-center ${className}`}
      role="status"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="relative flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.35, 1], opacity: [0.32, 0.06, 0.32] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-24 h-24 rounded-3xl bg-gradient-to-br from-[#6955E8] via-[#8B5CF6] to-[#67E8F9] blur-xl pointer-events-none"
        />
        <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F4F1FF] to-[#DCE5FF] dark:from-[#27205C] dark:to-[#171D3B] border border-[#6955E8]/25 dark:border-[#C4B5FD]/30 flex items-center justify-center shadow-[0_12px_32px_-10px_rgba(105,85,232,0.5)]">
          <CreateForgeMark size={34} animate={true} variant="glow" />
        </div>
      </div>

      <div className="space-y-1.5 max-w-sm">
        <h4 className="text-sm sm:text-base font-bold text-[#11152B] dark:text-[#F4F1FF] font-display flex items-center justify-center gap-1.5">
          <span className="text-[#6955E8] dark:text-[#67E8F9]">✦</span>
          <span>{title}</span>
        </h4>
        <div className="min-h-[20px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={msgIndex}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="text-xs font-semibold text-[#6955E8] dark:text-[#C4B5FD]"
            >
              {messages[msgIndex]}…
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="w-full max-w-md space-y-2.5 pt-1">
        {type === 'article' && (
          <div className="space-y-2.5 text-left">
            <div className={`h-4 rounded-lg w-3/4 ${shimmer}`} />
            <div className={`h-2.5 rounded-md w-full ${shimmer}`} />
            <div className={`h-2.5 rounded-md w-5/6 ${shimmer}`} />
            <div className={`h-2.5 rounded-md w-4/5 ${shimmer}`} />
            <div className={`h-3 rounded-lg w-1/2 mt-4 ${shimmer}`} />
            <div className={`h-2.5 rounded-md w-full ${shimmer}`} />
          </div>
        )}

        {type === 'titles' && (
          <div className="space-y-2.5">
            <div className={`h-11 rounded-xl border border-[#6955E8]/15 dark:border-[#C4B5FD]/15 ${shimmer}`} />
            <div className={`h-11 rounded-xl border border-[#6955E8]/15 dark:border-[#C4B5FD]/15 ${shimmer}`} />
            <div className={`h-11 rounded-xl border border-[#6955E8]/15 dark:border-[#C4B5FD]/15 ${shimmer}`} />
          </div>
        )}

        {type === 'image' && (
          <div className={`h-52 rounded-2xl border border-[#6955E8]/20 dark:border-[#C4B5FD]/20 flex items-center justify-center ${shimmer}`}>
            <span className="relative z-10 text-[11px] font-semibold text-[#27205C] dark:text-[#C4B5FD]">
              ✦ Synthesizing visual composition…
            </span>
          </div>
        )}

        {type === 'background' && (
          <div className={`h-52 rounded-2xl border border-[#6955E8]/20 dark:border-[#C4B5FD]/20 flex items-center justify-center ${shimmer}`}>
            <span className="relative z-10 text-[11px] font-semibold text-[#27205C] dark:text-[#C4B5FD]">
              ✦ Isolating alpha foreground channel…
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
