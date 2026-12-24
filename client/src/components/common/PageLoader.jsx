import React from 'react';
import { motion } from 'framer-motion';
import { CreateForgeMark } from '../brand/CreateForgeMark';

export const PageLoader = ({ message = 'Preparing CreateForge AI...' }) => {
  return (
    <div
      className="min-h-[60vh] flex flex-col items-center justify-center space-y-5 p-8 text-center"
      role="status"
      aria-busy="true"
    >
      <div className="relative flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0.08, 0.35] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-20 h-20 rounded-3xl bg-gradient-to-br from-[#6955E8] to-[#67E8F9] blur-md"
        />
        <div className="relative w-16 h-16 rounded-2xl glass-panel flex items-center justify-center shadow-[0_12px_32px_-8px_rgba(105,85,232,0.45)]">
          <CreateForgeMark size={32} animate={true} variant="glow" />
        </div>
      </div>
      <p className="text-xs sm:text-sm font-medium text-[#433D6B] dark:text-[#C4B5FD]">
        {message}
      </p>
    </div>
  );
};
