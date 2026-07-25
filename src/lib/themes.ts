export interface ColorTheme {
  id: string;
  name: string;
  gradient: string;
  border: string;
  accent: string;
  dot: string;
}

export const NOTE_THEMES: Record<string, ColorTheme> = {
  indigo: {
    id: 'indigo',
    name: 'Sapphire',
    gradient: 'from-indigo-900/40 via-indigo-950/20 to-slate-900/40',
    border: 'border-indigo-500/30 hover:border-indigo-400/50',
    accent: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    dot: 'bg-indigo-400',
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald',
    gradient: 'from-emerald-900/40 via-teal-950/20 to-slate-900/40',
    border: 'border-emerald-500/30 hover:border-emerald-400/50',
    accent: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    dot: 'bg-emerald-400',
  },
  amber: {
    id: 'amber',
    name: 'Sunset Amber',
    gradient: 'from-amber-900/40 via-orange-950/20 to-slate-900/40',
    border: 'border-amber-500/30 hover:border-amber-400/50',
    accent: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    dot: 'bg-amber-400',
  },
  fuchsia: {
    id: 'fuchsia',
    name: 'Neon Violet',
    gradient: 'from-fuchsia-900/40 via-purple-950/20 to-slate-900/40',
    border: 'border-fuchsia-500/30 hover:border-fuchsia-400/50',
    accent: 'text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/20',
    dot: 'bg-fuchsia-400',
  },
  rose: {
    id: 'rose',
    name: 'Rose Glow',
    gradient: 'from-rose-900/40 via-pink-950/20 to-slate-900/40',
    border: 'border-rose-500/30 hover:border-rose-400/50',
    accent: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
    dot: 'bg-rose-400',
  },
  cyan: {
    id: 'cyan',
    name: 'Electric Cyan',
    gradient: 'from-cyan-900/40 via-blue-950/20 to-slate-900/40',
    border: 'border-cyan-500/30 hover:border-cyan-400/50',
    accent: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    dot: 'bg-cyan-400',
  },
};

export const EMOJI_LIST = ['💡', '🚀', '🎨', '🔥', '⚡', '🧠', '✨', '📝', '🎯', '🔮', '🌐', '🛠️', '💎', '📈', '💬'];
