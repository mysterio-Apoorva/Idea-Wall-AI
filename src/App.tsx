import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../convex/_generated/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

import { Header } from './components/Header';
import { NoteCard } from './components/NoteCard';
import type { NoteItem } from './components/NoteCard';
import { NoteModal } from './components/NoteModal';
import { StatsBar } from './components/StatsBar';
import { EmptyState } from './components/EmptyState';
import type { Id } from '../convex/_generated/dataModel';

const TAGS_LIST = ['All', '#Tech', '#Design', '#AI', '#Productivity', '#Strategy', '#Creative', '#Personal'];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [selectedSentiment, setSelectedSentiment] = useState('All');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<NoteItem | null>(null);

  // Convex Realtime Subscriptions
  const rawNotes = useQuery(api.notes.list, {
    search: searchQuery || undefined,
    tag: selectedTag !== 'All' ? selectedTag : undefined,
    sentiment: selectedSentiment !== 'All' ? selectedSentiment : undefined,
  });

  const createNoteMutation = useMutation(api.notes.create);
  const updateNoteMutation = useMutation(api.notes.update);
  const deleteNoteMutation = useMutation(api.notes.remove);
  const seedSampleDataMutation = useMutation(api.notes.seedSampleData);

  const notesList: NoteItem[] = rawNotes || [];

  // Sort Notes
  const sortedNotes = [...notesList].sort((a, b) => {
    const timeA = a.timestamp || a._creationTime;
    const timeB = b.timestamp || b._creationTime;
    return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
  });

  // Handlers
  const handleOpenCreateModal = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (note: NoteItem) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleSaveNote = async (data: {
    title: string;
    content: string;
    emoji: string;
    colour: string;
    summary: string;
    sentiment: string;
    tag: string;
  }) => {
    if (editingNote) {
      await updateNoteMutation({
        id: editingNote._id,
        ...data,
      });
    } else {
      await createNoteMutation(data);
    }
  };

  const handleDeleteNote = async (id: Id<"notes">) => {
    if (confirm('Are you sure you want to delete this idea note?')) {
      await deleteNoteMutation({ id });
    }
  };

  const handleSeedData = async () => {
    await seedSampleDataMutation({});
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedTag('All');
    setSelectedSentiment('All');
  };

  const hasActiveFilters = searchQuery !== '' || selectedTag !== 'All' || selectedSentiment !== 'All';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-x-hidden pb-24">
      {/* Background Ambient Mesh Gradients */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="fixed bottom-10 right-1/4 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="fixed top-1/2 left-10 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Sticky Header */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedTag={selectedTag}
        setSelectedTag={setSelectedTag}
        selectedSentiment={selectedSentiment}
        setSelectedSentiment={setSelectedSentiment}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        totalNotes={notesList.length}
        tagsList={TAGS_LIST}
      />

      {/* Main Content Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Analytics Stats Bar */}
        <StatsBar notes={notesList} onSeedData={handleSeedData} />

        {/* Realtime Note Grid */}
        {rawNotes === undefined ? (
          /* Loading Skeleton Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-64 rounded-3xl glass-panel animate-pulse p-6 border border-white/10 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-white/10" />
                  <div className="h-6 w-3/4 bg-white/10 rounded-lg" />
                  <div className="h-4 w-full bg-white/10 rounded-lg" />
                  <div className="h-4 w-2/3 bg-white/10 rounded-lg" />
                </div>
                <div className="h-10 w-full bg-white/10 rounded-xl" />
              </div>
            ))}
          </div>
        ) : sortedNotes.length === 0 ? (
          <EmptyState
            onOpenModal={handleOpenCreateModal}
            onSeedData={handleSeedData}
            hasFilter={hasActiveFilters}
            onResetFilters={handleResetFilters}
          />
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {sortedNotes.map((note) => (
                <NoteCard
                  key={note._id}
                  note={note}
                  onEdit={handleOpenEditModal}
                  onDelete={handleDeleteNote}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      {/* Floating Action Button (+) */}
      <motion.button
        whileHover={{ scale: 1.08, rotate: 90 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleOpenCreateModal}
        className="fixed bottom-8 right-8 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 text-white shadow-2xl shadow-indigo-500/50 border border-white/30 backdrop-blur-xl group"
        title="Add New Idea Note"
      >
        <Plus className="w-7 h-7 stroke-[2.5]" />
        <span className="absolute -top-10 right-0 hidden group-hover:block px-3 py-1 text-xs font-semibold rounded-xl glass-panel text-white border border-white/20 whitespace-nowrap shadow-lg">
          Create Idea Note
        </span>
      </motion.button>

      {/* Creation / Edit Dialog Modal */}
      <NoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveNote}
        editingNote={editingNote}
      />
    </div>
  );
}
