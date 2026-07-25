import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Edit3, Trash2, Smile, Frown, MinusCircle, Tag, Clock } from 'lucide-react';
import { NOTE_THEMES } from '../lib/themes';
import type { Id } from '../../convex/_generated/dataModel';

export interface NoteItem {
  _id: Id<"notes">;
  _creationTime: number;
  title: string;
  content: string;
  emoji: string;
  colour: string;
  summary: string;
  sentiment: string;
  tag: string;
  timestamp?: number;
}

interface NoteCardProps {
  note: NoteItem;
  onEdit: (note: NoteItem) => void;
  onDelete: (id: Id<"notes">) => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onEdit, onDelete }) => {
  const theme = NOTE_THEMES[note.colour] || NOTE_THEMES.indigo;

  // Format relative timestamp
  const getRelativeTime = (timeMs: number) => {
    const diff = Math.max(0, Math.floor((Date.now() - timeMs) / 1000));
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  const formattedTime = getRelativeTime(note.timestamp || note._creationTime);

  // Sentiment badge rendering
  const renderSentimentBadge = () => {
    switch (note.sentiment) {
      case 'Positive':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            <Smile className="w-3.5 h-3.5 text-emerald-400" />
            Positive
          </span>
        );
      case 'Negative':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30">
            <Frown className="w-3.5 h-3.5 text-rose-400" />
            Negative
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-500/15 text-slate-300 border border-slate-500/30">
            <MinusCircle className="w-3.5 h-3.5 text-slate-400" />
            Neutral
          </span>
        );
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`relative group rounded-3xl p-6 bg-gradient-to-br ${theme.gradient} glass-card ${theme.border} flex flex-col justify-between overflow-hidden`}
    >
      {/* Decorative Glow Orb */}
      <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full ${theme.dot} opacity-20 blur-3xl group-hover:opacity-40 transition-opacity duration-500`} />

      <div>
        {/* Top Bar: Emoji Header + Sentiment & Actions */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl glass-panel-light flex items-center justify-center text-2xl shadow-inner border border-white/20">
              {note.emoji}
            </div>
            <div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 text-slate-300 border border-white/15">
                <Tag className="w-3 h-3 text-indigo-400" />
                {note.tag}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-1 opacity-90 group-hover:opacity-100 transition-opacity">
            {renderSentimentBadge()}

            {/* Quick Action Buttons */}
            <div className="flex items-center space-x-1 ml-1 bg-slate-900/40 p-1 rounded-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => onEdit(note)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                title="Edit Note"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onDelete(note._id)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/20 transition-all"
                title="Delete Note"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Note Title */}
        <h3 className="text-lg font-bold text-white tracking-tight mb-2 group-hover:text-indigo-200 transition-colors line-clamp-2">
          {note.title}
        </h3>

        {/* Main Content */}
        <p className="text-sm text-slate-300/90 font-normal leading-relaxed mb-4 whitespace-pre-wrap line-clamp-4">
          {note.content}
        </p>
      </div>

      {/* AI Output Card Section */}
      <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
        <div className="glass-panel-light p-3 rounded-2xl border border-white/10 bg-slate-950/30">
          <div className="flex items-center space-x-1.5 text-xs font-semibold text-indigo-300 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span>AI Executive Summary</span>
          </div>
          <p className="text-xs text-slate-200 font-medium italic leading-snug">
            "{note.summary}"
          </p>
        </div>

        {/* Card Footer info */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-500" />
            {formattedTime}
          </span>
          <span className="text-[10px] text-indigo-400/80 font-mono tracking-wider">
            CONVEX REALTIME
          </span>
        </div>
      </div>
    </motion.div>
  );
};
