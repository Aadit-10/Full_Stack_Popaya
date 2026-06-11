import React, { useState } from "react";
import MobileNav from "../components/MobileNav";
import SearchBar from "../components/SearchBar";
import NotesList from "../components/NotesList";
import ConfirmDialog from "../components/ConfirmDialog";
import { Plus } from "lucide-react";

/**
 * NotesListPage dashboard component that coordinates Sidebar navigation,
 * Search box queries, note list grid, FAB controls for mobile, and note deletion confirmations.
 */
export default function NotesListPage({
  notes,
  loading,
  tags,
  activeTag,
  setActiveTag,
  searchQuery,
  setSearchQuery,
  onEditNote,
  onCreateNote,
  onDeleteNote,
  onTogglePin
}) {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [deleteNoteId, setDeleteNoteId] = useState(null);

  const handleDeleteTrigger = (id) => {
    setDeleteNoteId(id);
  };

  const handleDeleteConfirm = () => {
    if (deleteNoteId) {
      onDeleteNote(deleteNoteId);
      setDeleteNoteId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col lg:flex-row relative">
      {/* Drawer menu on mobile, static menu on desktop */}
      <MobileNav
        tags={tags}
        activeTag={activeTag}
        onSelectTag={setActiveTag}
        isOpen={isNavOpen}
        setIsOpen={setIsNavOpen}
      />

      {/* Main dashboard column */}
      <main className="flex-1 flex flex-col min-h-0 py-4 px-4 md:py-6 md:px-6 lg:py-8 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Search header area */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 shrink-0">
          <div className="flex-1 max-w-xl">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onClear={() => setSearchQuery("")}
              matchCount={notes.length}
            />
          </div>

          {/* New note trigger (Desktop only) */}
          <button
            onClick={onCreateNote}
            type="button"
            className="hidden md:flex min-h-[44px] px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl items-center gap-2 shadow-lg shadow-indigo-950/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-950"
          >
            <Plus className="w-5 h-5" />
            <span>Create Note</span>
          </button>
        </div>

        {/* Selected tag banner */}
        {activeTag && (
          <div className="mb-4 flex items-center gap-2 shrink-0 animate-in fade-in duration-200">
            <span className="text-xs md:text-sm text-slate-500 font-medium">
              Active tag:
            </span>
            <span className="px-2.5 py-0.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold">
              #{activeTag}
            </span>
            <button
              onClick={() => setActiveTag("")}
              type="button"
              className="text-xs text-indigo-400 hover:text-indigo-300 underline font-semibold focus:outline-none"
            >
              Clear filter
            </button>
          </div>
        )}

        {/* Notes Grid lists */}
        <section className="flex-1 min-h-0">
          <NotesList
            notes={notes}
            loading={loading}
            onEdit={onEditNote}
            onDelete={handleDeleteTrigger}
            onTogglePin={onTogglePin}
          />
        </section>

        {/* Floating Action Button (FAB) for touch-friendly mobile note creation */}
        <button
          onClick={onCreateNote}
          type="button"
          className="md:hidden fixed bottom-6 right-6 z-30 w-14 h-14 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-xl shadow-indigo-950/60 transition-transform active:scale-95 duration-100 focus:outline-none"
          aria-label="Create new note"
        >
          <Plus className="w-7 h-7" />
        </button>

        {/* Deletion confirmation modal */}
        <ConfirmDialog
          isOpen={!!deleteNoteId}
          title="Delete Note"
          message="Are you sure you want to permanently delete this note? This action is irreversible."
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteNoteId(null)}
        />
      </main>
    </div>
  );
}
