import React, { useState, useEffect } from "react";
import { useNotes } from "./hooks/useNotes";
import { useSearch } from "./hooks/useSearch";
import NotesListPage from "./pages/NotesListPage";
import CreateEditPage from "./pages/CreateEditPage";

/**
 * Main application component. Sets up routing and hooks.
 */
function App() {
  // Navigation view: 'list' | 'create' | 'edit'
  const [view, setView] = useState("list");
  
  // Note selected for editing
  const [editingNote, setEditingNote] = useState(null);
  
  // Filter tag
  const [activeTag, setActiveTag] = useState("");

  // Search query hooks
  const { searchQuery, setSearchQuery, debouncedQuery } = useSearch("", 300);

  // Notes CRUD state hooks
  const {
    notes,
    loading,
    error,
    tags,
    loadNotes,
    createNote,
    updateNote,
    deleteNote,
    togglePin
  } = useNotes();

  // Load notes dynamically whenever search term or tag filter changes
  useEffect(() => {
    loadNotes(debouncedQuery, activeTag);
  }, [debouncedQuery, activeTag, loadNotes]);

  // Handler: Enter create view
  const handleCreateTrigger = () => {
    setEditingNote(null);
    setView("create");
  };

  // Handler: Enter edit view
  const handleEditTrigger = (note) => {
    setEditingNote(note);
    setView("edit");
  };

  // Handler: Save created note
  const handleCreateSave = async (notePayload) => {
    await createNote(notePayload);
    setView("list");
  };

  // Handler: Save edited note
  const handleEditSave = async (notePayload) => {
    if (editingNote) {
      await updateNote(editingNote.id, notePayload);
      setEditingNote(null);
      setView("list");
    }
  };

  // Handler: Cancel creation/edit
  const handleFormCancel = () => {
    setEditingNote(null);
    setView("list");
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Global Error Banner */}
      {error && (
        <div className="bg-rose-500/15 border-b border-rose-500/20 text-rose-400 px-4 py-3 text-sm font-semibold text-center z-50 sticky top-0">
          ⚠️ Error: {error}
        </div>
      )}

      {/* Render matching view state */}
      {view === "list" && (
        <NotesListPage
          notes={notes}
          loading={loading}
          tags={tags}
          activeTag={activeTag}
          setActiveTag={setActiveTag}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onCreateNote={handleCreateTrigger}
          onEditNote={handleEditTrigger}
          onDeleteNote={deleteNote}
          onTogglePin={togglePin}
        />
      )}

      {view === "create" && (
        <CreateEditPage
          note={null}
          onSave={handleCreateSave}
          onCancel={handleFormCancel}
        />
      )}

      {view === "edit" && (
        <CreateEditPage
          note={editingNote}
          onSave={handleEditSave}
          onCancel={handleFormCancel}
        />
      )}
    </div>
  );
}

export default App;
