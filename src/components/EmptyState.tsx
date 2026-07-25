import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Plus, RefreshCw } from 'lucide-react';

interface EmptyStateProps {
  onOpenModal: () => void;
  onSeedData: () => void;
  hasFilter: boolean;
  onResetFilters: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  onOpenModal,
  onSeedData,
  hasFilter,
  onResetFilters,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-panel rounded-3xl p-12 text-center max-w-xl mx-auto border border-white/10 my-12"
    >
      <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-500/25 border border-white/20">
        <Sparkles className="w-8 h-8 text-white animate-pulse" />
      </div>

      <h3 className="text-2xl font-bold text-white mb-2">
        {hasFilter ? 'No Matching Ideas Found' : 'Your Idea Wall is Fresh & Ready'}
      </h3>
      <p className="text-sm text-slate-300 mb-8 max-w-md mx-auto leading-relaxed">
        {hasFilter
          ? 'Try adjusting your search query, sentiment, or tag filters to explore other saved notes.'
          : 'Capture your first note, feature request, or product thought. AI will auto-summarize & score sentiment instantly!'}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        {hasFilter ? (
          <button
            onClick={onResetFilters}
            className="flex items-center space-x-2 px-6 py-3 rounded-2xl glass-panel-light text-slate-200 hover:text-white hover:bg-white/10 font-semibold text-sm transition-all border border-white/15"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reset Search & Filters</span>
          </button>
        ) : (
          <>
            <button
              onClick={onOpenModal}
              className="flex items-center space-x-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-sm shadow-xl shadow-indigo-500/30 hover:from-indigo-500 hover:to-purple-500 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Create First Idea Note</span>
            </button>
            <button
              onClick={onSeedData}
              className="flex items-center space-x-2 px-6 py-3 rounded-2xl glass-panel-light text-indigo-300 hover:bg-white/10 font-medium text-sm transition-all border border-indigo-500/20"
            >
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>Seed Sample Ideas</span>
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
};
