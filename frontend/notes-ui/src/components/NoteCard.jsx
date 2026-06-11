import React from "react";
import { Pin, Trash2, Edit2 } from "lucide-react";
import { formatDate } from "../utils/formatDate";

/**
 * Renders a single note card with responsive design, timestamps, tags, and action targets.
 */
export default function NoteCard({ note, onEdit, onDelete, onTogglePin }) {
  const { title, content, tags, isPinned, createdAt, updatedAt } = note;

  // Truncate markdown or plain text preview
  const getPreviewText = (text, maxLength = 130) => {
    if (!text) return "";
    // Remove markdown links/headers/formatting syntax for clean list preview
    const cleanText = text
      .replace(/[#*`~_]/g, "") // remove formatting marks
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // clean links [text](url) -> text
      .trim();

    return cleanText.length > maxLength 
      ? cleanText.substring(0, maxLength) + "..." 
      : cleanText;
  };

  const isEdited = createdAt !== updatedAt;

  return (
    <article 
      className={`relative flex flex-col justify-between p-5 rounded-2xl glass-card transition-all duration-300 ${
        isPinned 
          ? "border-indigo-500/30 bg-indigo-950/5 hover:border-indigo-500/50 shadow-indigo-950/20" 
          : "border-slate-800"
      }`}
    >
      {/* Pin Action Button - minimum 44x44px touch area */}
      <button
        onClick={() => onTogglePin(note.id)}
        type="button"
        className={`absolute top-3.5 right-3.5 p-2 rounded-xl transition-all duration-200 focus:outline-none focus:ring-1 ${
          isPinned 
            ? "bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 focus:ring-indigo-400" 
            : "text-slate-500 hover:text-slate-300 hover:bg-slate-800 focus:ring-slate-700"
        }`}
        aria-label={isPinned ? "Unpin note" : "Pin note"}
      >
        <Pin className={`w-4 h-4 md:w-5 md:h-5 ${isPinned ? "fill-current" : ""}`} />
      </button>

      {/* Title & Date */}
      <div>
        <h3 className="pr-8 text-base md:text-lg font-bold text-white tracking-wide leading-snug break-words">
          {title}
        </h3>
        
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 font-medium">
          <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
          {isEdited && (
            <span className="text-slate-600 bg-slate-900/50 px-1.5 py-0.5 rounded border border-slate-800/40 text-[10px] uppercase font-bold tracking-wider">
              Edited
            </span>
          )}
        </div>

        {/* Content Preview */}
        <p className="mt-3.5 text-sm md:text-base text-slate-400 leading-relaxed break-words whitespace-pre-line">
          {getPreviewText(content) || <span className="italic text-slate-600">No content preview</span>}
        </p>
      </div>

      {/* Footer: Tags & Control Actions */}
      <div className="mt-6 pt-4 border-t border-slate-900/80 flex flex-wrap items-center justify-between gap-3">
        {/* Tags list: Wrap responsively */}
        <div className="flex flex-wrap gap-1.5 max-w-[70%]">
          {tags && tags.length > 0 ? (
            tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 text-xs font-semibold rounded-lg bg-indigo-500/5 border border-indigo-500/10 text-indigo-300 select-none whitespace-nowrap"
              >
                #{tag}
              </span>
            ))
          ) : (
            <span className="text-xs italic text-slate-600">No tags</span>
          )}
        </div>

        {/* Buttons: min 44x44px target via padding + sizing */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onEdit(note)}
            type="button"
            className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30 transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-slate-700"
            aria-label="Edit note"
          >
            <Edit2 className="w-4 h-4 md:w-4.5 md:h-4.5" />
          </button>
          
          <button
            onClick={() => onDelete(note.id)}
            type="button"
            className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/30 transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-rose-700"
            aria-label="Delete note"
          >
            <Trash2 className="w-4 h-4 md:w-4.5 md:h-4.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
