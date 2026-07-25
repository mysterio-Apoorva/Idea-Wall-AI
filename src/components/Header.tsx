import React from 'react';
import { Search, Sparkles, SlidersHorizontal, ArrowUpDown, Tag, Smile, Frown, MinusCircle } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedTag: string;
  setSelectedTag: (tag: string) => void;
  selectedSentiment: string;
  setSelectedSentiment: (sentiment: string) => void;
  sortOrder: 'newest' | 'oldest';
  setSortOrder: (order: 'newest' | 'oldest') => void;
  totalNotes: number;
  tagsList: string[];
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
  selectedTag,
  setSelectedTag,
  selectedSentiment,
  setSelectedSentiment,
  sortOrder,
  setSortOrder,
  totalNotes,
  tagsList,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full glass-panel border-b border-white/10 px-4 sm:px-8 py-4 mb-8">
      <div className="max-w-7xl mx-auto flex flex-col space-y-4">
        {/* Top Row: Brand Header & Global Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 shadow-lg shadow-indigo-500/25 border border-white/20">
              <Sparkles className="w-6 h-6 text-white animate-pulse" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-slate-950 shadow-sm" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400 tracking-tight">
                  Idea Wall <span className="text-indigo-400 font-extrabold">AI</span>
                </h1>
                <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
                  {totalNotes} {totalNotes === 1 ? 'Idea' : 'Ideas'} • Live Sync
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Notion-style clarity meets Apple glass aesthetics • Powered by Convex Realtime
              </p>
            </div>
          </div>

          {/* Search Input & Controls */}
          <div className="flex items-center space-x-3 flex-1 md:max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ideas, AI summaries, or tags..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl glass-input text-sm text-slate-100 placeholder-slate-400 transition-all focus:ring-2 focus:ring-indigo-500/40"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Sort Toggle */}
            <button
              onClick={() => setSortOrder(sortOrder === 'newest' ? 'oldest' : 'newest')}
              className="flex items-center space-x-1.5 px-3 py-2.5 rounded-xl glass-panel-light hover:bg-white/10 text-xs font-medium text-slate-200 transition-all border border-white/10 whitespace-nowrap"
              title="Toggle sort order"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden sm:inline">{sortOrder === 'newest' ? 'Newest' : 'Oldest'}</span>
            </button>
          </div>
        </div>

        {/* Bottom Row: Filter Chips & Sentiment Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/5">
          {/* Tag Filters */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none max-w-full">
            <Tag className="w-3.5 h-3.5 text-slate-400 mr-1 shrink-0" />
            {tagsList.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1 text-xs font-medium rounded-lg transition-all shrink-0 ${
                  selectedTag === tag
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30 border border-indigo-400/30 font-semibold'
                    : 'glass-panel-light text-slate-300 hover:bg-white/10 border border-white/5'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Sentiment Filter */}
          <div className="flex items-center space-x-1 bg-slate-900/60 p-1 rounded-xl border border-white/10">
            <span className="text-[11px] font-medium text-slate-400 px-2 flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3 text-slate-400" /> Tone:
            </span>
            {[
              { id: 'All', label: 'All' },
              { id: 'Positive', label: 'Positive', icon: Smile, color: 'text-emerald-400' },
              { id: 'Neutral', label: 'Neutral', icon: MinusCircle, color: 'text-slate-400' },
              { id: 'Negative', label: 'Negative', icon: Frown, color: 'text-rose-400' },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedSentiment(s.id)}
                  className={`flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg transition-all ${
                    selectedSentiment === s.id
                      ? 'bg-white/15 text-white shadow-sm border border-white/20'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                >
                  {Icon && <Icon className={`w-3 h-3 ${s.color}`} />}
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};
