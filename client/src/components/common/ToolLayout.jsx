import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './Button';
import { CreateForgeLoader } from './CreateForgeLoader';
import { CreativePipelineNav } from './CreativePipelineNav';
import { useProject } from '../../context/ProjectContext';
import { AlertCircle, RefreshCw } from 'lucide-react';

export const ToolLayout = ({
  title,
  subtitle,
  description,
  badge,
  icon: Icon,
  actions,
  hideWorkflow = true,
  leftPane,
  rightPane,
  children,
  isLoading,
  loadingTitle,
  loadingMessages,
  loaderType = 'article',
  error,
  onClearError,
  onRetry,
}) => {
  const { activeProject, projects, setActiveProject } = useProject();
  const displayDescription = description || subtitle;

  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-5 pb-10">
      {/* 1. Elevated Glass Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#6955E8]/15 dark:border-[#C4B5FD]/15">
        <div className="flex items-center gap-3 min-w-0">
          {Icon && (
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#6955E8] to-[#27205C] text-white flex items-center justify-center shadow-[0_8px_22px_-6px_rgba(105,85,232,0.6)] shrink-0">
              <Icon className="w-5 h-5" />
            </div>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg sm:text-xl font-extrabold text-[#11152B] dark:text-white font-display truncate">
                {title}
              </h1>
              {badge && (
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F4F1FF] dark:bg-[#27205C] text-[#6955E8] dark:text-[#67E8F9] border border-[#6955E8]/20 dark:border-[#67E8F9]/25 shrink-0">
                  {badge}
                </span>
              )}
            </div>
            {displayDescription && (
              <p className="text-xs text-[#433D6B] dark:text-[#C7C4E2] truncate mt-0.5">
                {displayDescription}
              </p>
            )}
          </div>
        </div>

        {/* Right Header: Project Context & Actions */}
        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
          {activeProject ? (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/80 dark:bg-[#1C2244]/80 border border-[#6955E8]/18 dark:border-[#C4B5FD]/22 text-xs shadow-xs">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: activeProject.color || '#10B981' }}
              />
              <span className="font-semibold text-[#27205C] dark:text-[#F4F1FF] text-[11px] max-w-[140px] truncate">
                {activeProject.name}
              </span>
            </div>
          ) : projects?.length > 0 ? (
            <select
              value=""
              onChange={(e) => {
                const found = projects.find((p) => (p._id || p.id) === e.target.value);
                if (found) setActiveProject(found);
              }}
              className="text-xs px-3 py-1.5 rounded-xl bg-white/80 dark:bg-[#1C2244]/80 border border-[#6955E8]/18 dark:border-[#C4B5FD]/22 text-[#27205C] dark:text-[#F4F1FF] font-medium focus:outline-none focus:ring-2 focus:ring-[#6955E8]/35"
            >
              <option value="" disabled>
                Select Project ▼
              </option>
              {projects.map((p) => (
                <option key={p._id || p.id} value={p._id || p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          ) : null}

          {actions}
        </div>
      </div>

      {/* 2. Optional Workflow Pipeline Nav */}
      {!hideWorkflow && <CreativePipelineNav />}

      {/* 3. Global Error Banner */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3.5 rounded-2xl bg-rose-50/90 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/30 flex items-start justify-between gap-3 text-xs text-rose-700 dark:text-rose-200"
          role="alert"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Notice</p>
              <p className="mt-0.5 text-rose-600 dark:text-rose-300">{error}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {onRetry && (
              <Button
                size="xs"
                variant="outline"
                onClick={onRetry}
                className="text-rose-700 dark:text-rose-200 border-rose-300 dark:border-rose-500/40"
              >
                <RefreshCw className="w-3 h-3 mr-1" />
                Retry
              </Button>
            )}
            {onClearError && (
              <button
                onClick={onClearError}
                className="text-rose-500 hover:text-rose-700 dark:hover:text-rose-100 text-xs font-medium px-1.5"
              >
                Dismiss
              </button>
            )}
          </div>
        </motion.div>
      )}

      {/* 4. Main Content Workspace */}
      {children ? (
        children
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">{leftPane}</div>
          <div className="lg:col-span-7 space-y-4">
            <div className="p-5 sm:p-6 rounded-3xl glass-panel min-h-[420px] flex flex-col justify-between">
              {isLoading ? (
                <div className="flex-1 flex items-center justify-center py-8">
                  <CreateForgeLoader
                    variant="ai"
                    type={loaderType}
                    title={loadingTitle || 'Creating your result'}
                    messages={loadingMessages}
                  />
                </div>
              ) : (
                rightPane
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
