import React from 'react';
import { Sparkles, Smile, Tag, Layers } from 'lucide-react';
import type { NoteItem } from './NoteCard';

interface StatsBarProps {
  notes: NoteItem[];
  onSeedData: () => void;
}

export const StatsBar: React.FC<StatsBarProps> = ({ notes, onSeedData }) => {
  const totalNotes = notes.length;
  const positiveNotes = notes.filter((n) => n.sentiment === 'Positive').length;
  const topTagMap: Record<string, number> = {};

  notes.forEach((n) => {
    topTagMap[n.tag] = (topTagMap[n.tag] || 0) + 1;
  });

  const sortedTags = Object.entries(topTagMap).sort((a, b) => b[1] - a[1]);
  const topTag = sortedTags[0] ? sortedTags[0][0] : '#General';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* Metric 1 */}
      <div className="glass-panel p-5 rounded-3xl border border-white/10 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Ideas</p>
          <h3 className="text-3xl font-extrabold text-white mt-1">{totalNotes}</h3>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
          <Layers className="w-6 h-6" />
        </div>
      </div>

      {/* Metric 2 */}
      <div className="glass-panel p-5 rounded-3xl border border-white/10 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">AI Sentiment Ratio</p>
          <h3 className="text-3xl font-extrabold text-emerald-400 mt-1">
            {totalNotes > 0 ? `${Math.round((positiveNotes / totalNotes) * 100)}%` : '0%'}
          </h3>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
          <Smile className="w-6 h-6" />
        </div>
      </div>

      {/* Metric 3 */}
      <div className="glass-panel p-5 rounded-3xl border border-white/10 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Top AI Category</p>
          <h3 className="text-xl font-bold text-indigo-300 mt-1 truncate max-w-[140px]">{topTag}</h3>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400">
          <Tag className="w-6 h-6" />
        </div>
      </div>

      {/* Metric 4 / Quick Seed Action */}
      <div className="glass-panel p-5 rounded-3xl border border-white/10 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Convex Realtime</p>
          <button
            onClick={onSeedData}
            className="mt-1 text-xs font-bold text-indigo-400 hover:text-indigo-300 underline flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Seed Sample Ideas
          </button>
        </div>
        <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          Active
        </div>
      </div>
    </div>
  );
};
