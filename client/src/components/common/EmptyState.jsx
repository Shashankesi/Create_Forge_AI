import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './Button';
import { CreateForgeMark } from '../brand/CreateForgeMark';
import { Sparkles } from 'lucide-react';

export const EmptyState = ({
  icon: Icon,
  title = 'Your workspace is ready',
  description = 'Create your first article, title, or visual to start building your library.',
  actionLabel,
  onAction,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`p-8 sm:p-10 text-center space-y-4 max-w-md mx-auto flex flex-col items-center justify-center select-none ${className}`}
    >
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-0 -m-3 rounded-full bg-gradient-to-br from-[#6955E8]/20 via-[#C4B5FD]/25 to-[#67E8F9]/20 blur-xl"
        />
        <motion.div
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F4F1FF] to-[#DCE5FF] dark:from-[#27205C] dark:to-[#171D3B] border border-[#6955E8]/20 dark:border-[#C4B5FD]/25 shadow-[0_12px_28px_-10px_rgba(105,85,232,0.3)] flex items-center justify-center text-[#6955E8] dark:text-[#C4B5FD]"
        >
          {Icon ? <Icon className="w-7 h-7" /> : <CreateForgeMark size={30} variant="glow" />}
          <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-gradient-to-br from-[#6955E8] to-[#67E8F9] text-white flex items-center justify-center shadow-sm">
            <Sparkles className="w-2.5 h-2.5" />
          </span>
        </motion.div>
      </div>

      <div className="space-y-1.5">
        <h4 className="text-base font-bold text-[#11152B] dark:text-[#F4F1FF] font-display">
          {title}
        </h4>
        <p className="text-xs sm:text-sm text-[#433D6B] dark:text-[#C7C4E2] leading-relaxed">
          {description}
        </p>
      </div>

      {actionLabel && onAction && (
        <div className="pt-2">
          <Button size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </motion.div>
  );
};
