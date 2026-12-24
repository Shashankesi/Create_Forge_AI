import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from './Button';

export const ErrorState = ({
  title = 'Something went wrong',
  message = "We couldn't complete your request. Please try again.",
  onRetry,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`p-6 sm:p-8 rounded-2xl bg-rose-50/85 dark:bg-rose-950/30 backdrop-blur-md border border-rose-200/90 dark:border-rose-500/30 text-center space-y-4 max-w-md mx-auto shadow-sm ${className}`}
      role="alert"
    >
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-100 to-rose-200/70 dark:from-rose-900/50 dark:to-rose-950/80 border border-rose-300/60 dark:border-rose-500/30 text-rose-600 dark:text-rose-300 flex items-center justify-center mx-auto shadow-xs">
        <AlertCircle className="w-6 h-6" />
      </div>

      <div className="space-y-1.5">
        <h4 className="text-sm sm:text-base font-bold text-rose-900 dark:text-rose-100 font-display">
          {title}
        </h4>
        <p className="text-xs text-rose-700 dark:text-rose-300/90 leading-relaxed">
          {message}
        </p>
      </div>

      {onRetry && (
        <div className="pt-1 flex justify-center">
          <Button variant="outline" size="sm" icon={RefreshCw} iconPosition="left" onClick={onRetry}>
            Try Again
          </Button>
        </div>
      )}
    </motion.div>
  );
};
