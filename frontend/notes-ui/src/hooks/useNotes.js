import { useState, useEffect, useCallback } from "react";
import { api } from "../utils/api";

/**
 * Custom hook to encapsulate notes state management and CRUD interactions.
 */
export function useNotes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tags, setTags] = useState([]);

  /**
   * Sort notes: pinned first, then by updatedAt descending
   */
  const sortNotes = (notesList) => {
    return [...notesList].sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });
  };

  /**
   * Load notes list matching criteria
   */
  const loadNotes = useCallback(async (q = "", tag = "") => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.getNotes(q, tag);
      if (res.success) {
        setNotes(sortNotes(res.data));
      } else {
        throw new Error(res.error || "Failed to load notes");
      }
    } catch (err) {
      setError(err.message || "Failed to retrieve notes");
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Scan all notes to dynamically generate list of unique tags
   */
  const loadAllTags = useCallback(async () => {
    try {
      const res = await api.getNotes();
      if (res.success) {
        const uniqueTags = new Set();
        res.data.forEach(note => {
          if (Array.isArray(note.tags)) {
            note.tags.forEach(t => {
              if (t.trim()) uniqueTags.add(t.trim());
            });
          }
        });
        setTags(Array.from(uniqueTags).sort());
      }
    } catch (err) {
      console.error("Failed to load tags list:", err);
    }
  }, []);

  /**
   * Create a new note
   */
  const createNote = async (noteData) => {
    setError(null);
    try {
      const res = await api.createNote(noteData);
      if (res.success) {
        setNotes(prev => sortNotes([res.data, ...prev]));
        await loadAllTags();
        return res.data;
      } else {
        throw new Error(res.error || "Failed to create note");
      }
    } catch (err) {
      setError(err.message || "Failed to create note");
      throw err;
    }
  };

  /**
   * Update an existing note
   */
  const updateNote = async (id, noteData) => {
    setError(null);
    try {
      const res = await api.updateNote(id, noteData);
      if (res.success) {
        setNotes(prev => sortNotes(prev.map(note => note.id === id ? res.data : note)));
        await loadAllTags();
        return res.data;
      } else {
        throw new Error(res.error || "Failed to update note");
      }
    } catch (err) {
      setError(err.message || "Failed to update note");
      throw err;
    }
  };

  /**
   * Delete note by ID
   */
  const deleteNote = async (id) => {
    setError(null);
    try {
      const res = await api.deleteNote(id);
      if (res.success) {
        setNotes(prev => prev.filter(note => note.id !== id));
        await loadAllTags();
        return true;
      } else {
        throw new Error(res.error || "Failed to delete note");
      }
    } catch (err) {
      setError(err.message || "Failed to delete note");
      throw err;
    }
  };

  /**
   * Shortcut to toggle the pinned status of a note
   */
  const togglePin = async (id) => {
    const target = notes.find(n => n.id === id);
    if (!target) return;
    
    return updateNote(id, { isPinned: !target.isPinned });
  };

  // Run once to load initial list of unique tags
  useEffect(() => {
    loadAllTags();
  }, [loadAllTags]);

  return {
    notes,
    loading,
    error,
    tags,
    loadNotes,
    loadAllTags,
    createNote,
    updateNote,
    deleteNote,
    togglePin
  };
}
