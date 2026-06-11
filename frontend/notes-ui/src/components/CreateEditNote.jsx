import React, { useState, useEffect, useRef } from "react";
import { marked } from "marked";
import { Pin, X, Plus, Eye, Edit, Save, Trash2, ArrowLeft } from "lucide-react";

// Configure marked options for line breaks
marked.setOptions({
  gfm: true,
  breaks: true
});

/**
 * Responsive modal-overlay form to create or edit a note.
 * Features mobile-friendly full-screen layout, tabbed markdown editor on mobile,
 * split-view on desktop, tag management, and localStorage auto-save draft functionality.
 */
export default function CreateEditNote({ note, onSave, onCancel }) {
  const isEditing = !!note;

  // Form states
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [tags, setTags] = useState(note?.tags || []);
  const [isPinned, setIsPinned] = useState(note?.isPinned || false);
  
  // Tag input state
  const [tagInput, setTagInput] = useState("");

  // Validation & Saving states
  const [validationError, setValidationError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [autoSaveStatus, setAutoSaveStatus] = useState("Saved"); // "Saved", "Unsaved Changes", "Saving Draft..."

  // Mobile layout state: "write" or "preview" tab
  const [mobileTab, setMobileTab] = useState("write");

  // Track draft restoration
  const [draftRestored, setDraftRestored] = useState(false);

  // References for tracking changes for auto-save
  const lastSavedTitle = useRef(note?.title || "");
  const lastSavedContent = useRef(note?.content || "");
  const lastSavedTags = useRef(note?.tags || []);
  const lastSavedPinned = useRef(note?.isPinned || false);

  const autoSaveTimer = useRef(null);

  // Local storage key based on note ID or 'new'
  const draftKey = isEditing ? `note_draft_${note.id}` : "note_draft_new";

  // Load draft from localStorage on mount
  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem(draftKey);
      if (savedDraft) {
        const parsed = JSON.parse(savedDraft);
        setTitle(parsed.title || "");
        setContent(parsed.content || "");
        setTags(parsed.tags || []);
        setIsPinned(!!parsed.isPinned);
        setDraftRestored(true);
        setAutoSaveStatus("Draft Restored");
      }
    } catch (e) {
      console.error("Failed to load draft:", e);
    }
  }, [draftKey]);

  // Handle auto-saving every 2 seconds if there are changes
  useEffect(() => {
    // Check if current form state is different from last saved/loaded state
    const hasChanges = 
      title !== lastSavedTitle.current ||
      content !== lastSavedContent.current ||
      JSON.stringify(tags) !== JSON.stringify(lastSavedTags.current) ||
      isPinned !== lastSavedPinned.current;

    if (hasChanges) {
      setAutoSaveStatus("Unsaved Changes");
      
      // Clear old timeout
      if (autoSaveTimer.current) {
        clearTimeout(autoSaveTimer.current);
      }

      // Start new timeout for 2 seconds
      autoSaveTimer.current = setTimeout(() => {
        try {
          setAutoSaveStatus("Saving Draft...");
          const draftPayload = { title, content, tags, isPinned };
          localStorage.setItem(draftKey, JSON.stringify(draftPayload));
          
          // Sync last saved ref
          lastSavedTitle.current = title;
          lastSavedContent.current = content;
          lastSavedTags.current = [...tags];
          lastSavedPinned.current = isPinned;
          
          setTimeout(() => {
            setAutoSaveStatus("Draft Saved");
          }, 300);
        } catch (e) {
          console.error("Auto-save failed", e);
        }
      }, 2000);
    }

    return () => {
      if (autoSaveTimer.current) {
        clearTimeout(autoSaveTimer.current);
      }
    };
  }, [title, content, tags, isPinned, draftKey]);

  // Clear draft from localStorage on successful save
  const clearDraft = () => {
    localStorage.removeItem(draftKey);
    if (autoSaveTimer.current) {
      clearTimeout(autoSaveTimer.current);
    }
  };

  // Handle saving the note
  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError("");

    // Front-end validation
    if (!title || title.trim() === "") {
      setValidationError("Title is required and cannot be empty.");
      return;
    }

    setIsSaving(true);
    try {
      const payload = {
        title: title.trim(),
        content: content.trim(),
        tags,
        isPinned
      };
      
      await onSave(payload);
      clearDraft();
    } catch (err) {
      setValidationError(err.message || "Failed to save note. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  // Tags manipulation handlers
  const handleAddTag = () => {
    const cleanTag = tagInput.trim().toLowerCase();
    if (cleanTag && !tags.includes(cleanTag)) {
      setTags([...tags, cleanTag]);
      setTagInput("");
    }
  };

  const handleKeyDownTag = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  // Render markdown helper
  const renderMarkdown = () => {
    try {
      return { __html: marked.parse(content || "*No content yet. Start writing...*") };
    } catch (e) {
      return { __html: "<p class='text-rose-500'>Error parsing markdown</p>" };
    }
  };

  return (
    <div className="fixed inset-0 z-40 bg-slate-950 flex flex-col md:inset-4 md:rounded-3xl md:border md:border-slate-800 md:shadow-2xl md:max-w-6xl md:mx-auto md:my-auto md:h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-250">
      
      {/* Form Header (Mobile full, Desktop nice top bar) */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3">
          {/* Back button (Mobile only) */}
          <button
            onClick={onCancel}
            type="button"
            className="md:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-850 focus:outline-none"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <h2 className="text-base md:text-lg font-bold text-white tracking-wide">
            {isEditing ? "Edit Note" : "Create Note"}
          </h2>
        </div>

        {/* Auto-save & Status panel */}
        <div className="flex items-center gap-4">
          <span 
            className={`text-xs font-semibold px-2 py-0.5 rounded-full select-none ${
              autoSaveStatus === "Draft Saved" || autoSaveStatus === "Saved"
                ? "text-emerald-400 bg-emerald-500/10"
                : autoSaveStatus === "Saving Draft..."
                ? "text-indigo-400 bg-indigo-500/10 animate-pulse"
                : "text-slate-500 bg-slate-900"
            }`}
          >
            {autoSaveStatus}
          </span>

          {/* Desktop Pin action on top bar */}
          <button
            onClick={() => setIsPinned(!isPinned)}
            type="button"
            className={`p-2 rounded-xl transition-all duration-200 focus:outline-none ${
              isPinned
                ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
            }`}
            aria-label="Toggle pin"
          >
            <Pin className={`w-4 h-4 md:w-5 md:h-5 ${isPinned ? "fill-current" : ""}`} />
          </button>

          {/* Close button (Desktop only) */}
          <button
            onClick={onCancel}
            type="button"
            className="hidden md:flex p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content Area (Form) */}
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col min-h-0 bg-slate-950">
        
        {/* Validation Errors banner */}
        {validationError && (
          <div className="bg-rose-500/15 border-b border-rose-500/20 text-rose-400 px-4 py-2 text-xs md:text-sm font-semibold tracking-wide">
            {validationError}
          </div>
        )}

        {/* Draft Restored Banner */}
        {draftRestored && (
          <div className="bg-indigo-500/10 border-b border-indigo-500/20 text-indigo-300 px-4 py-2 text-xs flex justify-between items-center">
            <span>Restored draft session automatically from localStorage.</span>
            <button 
              type="button" 
              onClick={() => {
                clearDraft();
                setTitle(note?.title || "");
                setContent(note?.content || "");
                setTags(note?.tags || []);
                setIsPinned(note?.isPinned || false);
                setDraftRestored(false);
                setAutoSaveStatus("Saved");
              }}
              className="underline text-indigo-400 hover:text-indigo-300 focus:outline-none"
            >
              Discard Draft
            </button>
          </div>
        )}

        {/* Inputs Pane: Title */}
        <div className="px-4 py-3 bg-slate-900/20 border-b border-slate-900 shrink-0">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note Title (Required)"
            className="w-full bg-transparent text-white font-extrabold text-lg md:text-xl border-none focus:outline-none placeholder-slate-600 focus:ring-0 px-0"
            required
            aria-label="Note Title"
          />
        </div>

        {/* Editor Body: Split-Pane for Desktop, Tabbed for Mobile */}
        <div className="flex-1 flex flex-col md:flex-row min-h-0">
          
          {/* Mobile Tab Selectors (hidden on desktop) */}
          <div className="md:hidden flex border-b border-slate-900 shrink-0">
            <button
              type="button"
              onClick={() => setMobileTab("write")}
              className={`flex-1 min-h-[44px] flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider ${
                mobileTab === "write"
                  ? "border-b-2 border-indigo-500 text-white"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <Edit className="w-4 h-4" />
              Write
            </button>
            <button
              type="button"
              onClick={() => setMobileTab("preview")}
              className={`flex-1 min-h-[44px] flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider ${
                mobileTab === "preview"
                  ? "border-b-2 border-indigo-500 text-white"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <Eye className="w-4 h-4" />
              Preview
            </button>
          </div>

          {/* LEFT PANEL: Text Editor */}
          <div 
            className={`flex-1 flex flex-col min-h-0 border-r border-slate-900/60 p-4 ${
              mobileTab === "write" ? "flex" : "hidden md:flex"
            }`}
          >
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Start writing... (Supports Markdown: # Heading, - list, **bold**)"
              className="flex-1 bg-transparent text-slate-300 placeholder-slate-600 text-sm md:text-base border-none focus:outline-none resize-none focus:ring-0 p-0 font-sans"
              aria-label="Note Content"
            />
          </div>

          {/* RIGHT PANEL: Live Markdown Preview */}
          <div 
            className={`flex-1 flex flex-col min-h-0 p-4 bg-slate-950/40 overflow-y-auto ${
              mobileTab === "preview" ? "flex" : "hidden md:flex"
            }`}
          >
            <div 
              className="markdown-preview prose prose-invert max-w-none"
              dangerouslySetInnerHTML={renderMarkdown()}
            />
          </div>
        </div>

        {/* BOTTOM METADATA: Tag input + badges */}
        <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 shrink-0">
          <div className="flex flex-col gap-3">
            
            {/* Tag Pills */}
            <div className="flex flex-wrap gap-1.5 min-h-[24px]">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 text-xs font-semibold rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center gap-1.5"
                >
                  #{tag}
                  <button
                    onClick={() => handleRemoveTag(tag)}
                    type="button"
                    className="p-0.5 rounded-full hover:bg-indigo-500/20 text-indigo-300 focus:outline-none"
                    aria-label={`Remove tag ${tag}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {tags.length === 0 && (
                <span className="text-xs text-slate-500 italic py-1">
                  No tags added yet. Type below and hit Enter.
                </span>
              )}
            </div>

            {/* Tag Input row */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleKeyDownTag}
                placeholder="Add tag (e.g. personal, work)"
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 min-h-[44px]"
              />
              <button
                onClick={handleAddTag}
                type="button"
                className="p-2.5 rounded-xl bg-slate-850 hover:bg-slate-800 border border-slate-800 text-slate-300 transition-colors min-h-[44px] flex items-center justify-center aspect-square"
                aria-label="Add tag"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* FOOTER ACTIONS: Cancel & Save */}
        <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 flex items-center justify-end gap-3 shrink-0">
          <button
            onClick={onCancel}
            type="button"
            className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 text-sm font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all duration-200 focus:outline-none"
          >
            Cancel
          </button>
          
          <button
            type="submit"
            disabled={isSaving}
            className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-950/30 transition-all duration-200 focus:outline-none disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            {isSaving ? "Saving..." : "Save Note"}
          </button>
        </div>
      </form>
    </div>
  );
}
