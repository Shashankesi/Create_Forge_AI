import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export const SuccessState = ({
  title = 'Created successfully',
  message = 'Your result is ready.',
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`p-6 sm:p-8 rounded-2xl bg-emerald-50/75 dark:bg-emerald-950/25 backdrop-blur-md border border-emerald-200/80 dark:border-emerald-500/30 text-center space-y-3.5 max-w-md mx-auto ${className}`}
      role="status"
    >
      <motion.div
        initial={{ scale: 0.6, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-[0_10px_24px_-8px_rgba(16,185,129,0.65)] flex items-center justify-center mx-auto"
      >
        <CheckCircle2 className="w-6 h-6" />
      </motion.div>
      <div className="space-y-1">
        <h4 className="text-sm sm:text-base font-bold text-[#11152B] dark:text-white font-display">
          {title}
        </h4>
        <p className="text-xs text-emerald-800 dark:text-emerald-200/90 leading-relaxed">
          {message}
        </p>
      </div>
    </motion.div>
  );
};
