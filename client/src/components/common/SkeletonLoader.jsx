import React from 'react';

const shimmerBlock =
  'relative overflow-hidden bg-[#DCE5FF]/55 dark:bg-[#27205C]/45 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/50 dark:before:via-[#C4B5FD]/15 before:to-transparent before:animate-shimmer';

/**
 * SkeletonLoader for content blocks
 */
export const SkeletonLoader = ({ lines = 4, className = '' }) => {
  return (
    <div className={`space-y-3 w-full ${className}`} role="status" aria-busy="true">
      <div className={`h-4 rounded-lg w-3/4 ${shimmerBlock}`} />
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`h-3 rounded-md ${shimmerBlock} ${
            i % 2 === 0 ? 'w-full' : 'w-5/6'
          }`}
        />
      ))}
    </div>
  );
};

export const CardSkeleton = ({ className = '' }) => {
  return (
    <div className={`p-6 rounded-2xl glass-panel space-y-4 ${className}`}>
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl shrink-0 ${shimmerBlock}`} />
        <div className={`h-4 rounded-lg w-1/2 ${shimmerBlock}`} />
      </div>
      <div className="space-y-2.5">
        <div className={`h-3 rounded-md w-full ${shimmerBlock}`} />
        <div className={`h-3 rounded-md w-5/6 ${shimmerBlock}`} />
        <div className={`h-3 rounded-md w-2/3 ${shimmerBlock}`} />
      </div>
    </div>
  );
};

export const PageSkeleton = () => {
  return (
    <div className="space-y-6 pb-12" role="status" aria-busy="true">
      <div className="flex items-center justify-between pb-4 border-b border-[#6955E8]/15 dark:border-[#C4B5FD]/15">
        <div className="space-y-2">
          <div className={`h-7 rounded-xl w-48 ${shimmerBlock}`} />
          <div className={`h-3.5 rounded-md w-72 ${shimmerBlock}`} />
        </div>
        <div className={`h-9 rounded-xl w-28 ${shimmerBlock}`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <CardSkeleton />
        </div>
        <div className="lg:col-span-7 space-y-4">
          <CardSkeleton className="min-h-[420px]" />
        </div>
      </div>
    </div>
  );
};

export const DashboardSkeleton = () => {
  return (
    <div className="space-y-7 pb-12" role="status" aria-busy="true">
      <div className={`p-8 rounded-3xl h-56 ${shimmerBlock}`} />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className={`rounded-2xl h-24 ${shimmerBlock}`} />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
};
