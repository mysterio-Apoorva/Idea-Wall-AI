import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Wand2, Check, Smile, Frown, MinusCircle, Tag } from 'lucide-react';
import { EMOJI_LIST, NOTE_THEMES } from '../lib/themes';
import { generateAIAnalysis } from '../lib/ai';
import confetti from 'canvas-confetti';
import type { NoteItem } from './NoteCard';

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (noteData: {
    title: string;
    content: string;
    emoji: string;
    colour: string;
    summary: string;
    sentiment: string;
    tag: string;
  }) => Promise<void>;
  editingNote?: NoteItem | null;
}

export const NoteModal: React.FC<NoteModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingNote,
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [emoji, setEmoji] = useState('💡');
  const [colour, setColour] = useState('indigo');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
      setEmoji(editingNote.emoji);
      setColour(editingNote.colour);
    } else {
      setTitle('');
      setContent('');
      setEmoji('💡');
      setColour('indigo');
    }
  }, [editingNote, isOpen]);

  // Real-time AI preview generated from current input
  const aiPreview = generateAIAnalysis(title, content);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    try {
      await onSave({
        title: title.trim(),
        content: content.trim(),
        emoji,
        colour,
        summary: aiPreview.summary,
        sentiment: aiPreview.sentiment,
        tag: aiPreview.tag,
      });

      // Confetti burst on successful creation
      if (!editingNote) {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#6366f1', '#a855f7', '#ec4899', '#10b981'],
        });
      }

      onClose();
    } catch (error) {
      console.error('Failed to save note:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-xl transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl glass-panel rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl z-10 my-8 overflow-hidden"
        >
          {/* Top Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-xl">
                {emoji}
              </div>
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  {editingNote ? 'Edit Idea Note' : 'Capture New Idea'}
                </h2>
                <p className="text-xs text-slate-400">
                  AI will auto-summarize, score sentiment & assign smart tags
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Idea Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. AI-Powered Smart Assistant for Figma"
                className="w-full px-4 py-3 rounded-2xl glass-input text-white text-base font-semibold placeholder-slate-500"
              />
            </div>

            {/* Emoji & Theme Selector Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Emoji Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Select Emoji
                </label>
                <div className="flex items-center space-x-1.5 overflow-x-auto p-2 glass-panel-light rounded-2xl border border-white/10 scrollbar-none">
                  {EMOJI_LIST.map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => setEmoji(item)}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg transition-transform ${
                        emoji === item
                          ? 'bg-indigo-600 scale-110 shadow-lg border border-white/40'
                          : 'hover:bg-white/10 opacity-70 hover:opacity-100'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Theme Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Glass Theme
                </label>
                <div className="grid grid-cols-6 gap-2 p-2 glass-panel-light rounded-2xl border border-white/10">
                  {Object.entries(NOTE_THEMES).map(([key, t]) => (
                    <button
                      type="button"
                      key={key}
                      onClick={() => setColour(key)}
                      className={`h-9 rounded-xl flex items-center justify-center transition-all ${t.dot} ${
                        colour === key ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-950 scale-105' : 'opacity-60 hover:opacity-100'
                      }`}
                      title={t.name}
                    >
                      {colour === key && <Check className="w-4 h-4 text-slate-950 font-bold" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Content Textarea */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Note Details & Context
              </label>
              <textarea
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your thoughts, specs, or brainstorm notes..."
                className="w-full px-4 py-3 rounded-2xl glass-input text-slate-200 text-sm placeholder-slate-500 leading-relaxed resize-none"
              />
            </div>

            {/* Real-time AI Analysis Live Preview Box */}
            <div className="glass-panel-light p-4 rounded-2xl border border-indigo-500/30 bg-indigo-950/20 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs font-bold text-indigo-300">
                  <Wand2 className="w-4 h-4 text-indigo-400 animate-bounce" />
                  <span>Real-time AI Preview</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-white/10 text-slate-300 border border-white/10">
                    <Tag className="w-3 h-3 text-indigo-400" />
                    {aiPreview.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-medium">
                    {aiPreview.sentiment === 'Positive' && <Smile className="w-3 h-3 text-emerald-400" />}
                    {aiPreview.sentiment === 'Negative' && <Frown className="w-3 h-3 text-rose-400" />}
                    {aiPreview.sentiment === 'Neutral' && <MinusCircle className="w-3 h-3 text-slate-400" />}
                    {aiPreview.sentiment}
                  </span>
                </div>
              </div>

              <div className="text-xs text-slate-300 italic bg-slate-950/40 p-2.5 rounded-xl border border-white/5">
                <span className="text-indigo-400 font-semibold not-italic mr-1">Summary:</span>
                "{aiPreview.summary}"
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl glass-panel-light text-slate-300 hover:text-white hover:bg-white/10 text-sm font-medium transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !title.trim()}
                className="flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isSubmitting ? 'Saving to Convex...' : editingNote ? 'Update Note' : 'Save Idea'}</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
