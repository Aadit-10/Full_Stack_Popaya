import React from "react";
import NoteCard from "./NoteCard";
import { FileText } from "lucide-react";

/**
 * Grid layout component to display note cards.
 * Handles loading skeleton placeholders and empty list messages.
 */
export default function NotesList({ notes, loading, onEdit, onDelete, onTogglePin }) {
  // Skeleton Loader for smooth user experience
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <div 
            key={num} 
            className="p-5 h-56 rounded-2xl glass-card border border-slate-900/60 animate-pulse flex flex-col justify-between"
          >
            <div>
              <div className="h-5 bg-slate-800 rounded-md w-3/4"></div>
              <div className="h-3 bg-slate-800 rounded-md w-1/3 mt-2.5"></div>
              <div className="space-y-2 mt-5">
                <div className="h-3 bg-slate-850 rounded-md w-full"></div>
                <div className="h-3 bg-slate-850 rounded-md w-5/6"></div>
              </div>
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-slate-900/20">
              <div className="h-4 bg-slate-800 rounded-md w-1/4"></div>
              <div className="flex gap-2">
                <div className="w-8 h-8 bg-slate-800 rounded-lg"></div>
                <div className="w-8 h-8 bg-slate-800 rounded-lg"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Empty state when no notes exist
  if (!notes || notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 px-4">
        <div className="p-4 bg-slate-900/40 rounded-2xl border border-slate-800/60 text-slate-500 mb-4">
          <FileText className="w-12 h-12" />
        </div>
        <h3 className="text-lg font-bold text-white tracking-wide">
          No notes found
        </h3>
        <p className="mt-2 text-sm text-slate-400 max-w-xs leading-relaxed">
          Create a new note to capture your thoughts, or try clearing search queries and tag filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
          onTogglePin={onTogglePin}
        />
      ))}
    </div>
  );
}
