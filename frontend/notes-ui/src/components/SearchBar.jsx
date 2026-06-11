import React from "react";
import { Search, X } from "lucide-react";

/**
 * Responsive search bar component with built-in search clearing and matches display.
 */
export default function SearchBar({ value, onChange, onClear, matchCount }) {
  return (
    <div className="w-full">
      <div className="relative flex items-center">
        {/* Search icon (scaled responsively) */}
        <span className="absolute left-4 text-slate-500 pointer-events-none">
          <Search className="w-5 h-5 md:w-6 md:h-6" />
        </span>
        
        {/* Input target is 48px tall (exceeds min touch target of 44px) */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by title & content..."
          className="w-full min-h-[48px] pl-12 pr-12 py-3 rounded-2xl bg-slate-900/60 border border-slate-800 text-slate-200 placeholder-slate-500 text-base focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-200"
          aria-label="Search notes"
        />

        {/* Show clear button when input has text */}
        {value && (
          <button
            onClick={onClear}
            type="button"
            className="absolute right-4 p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-all duration-200 focus:outline-none"
            aria-label="Clear search"
          >
            <X className="w-5.5 h-5.5" />
          </button>
        )}
      </div>

      {/* Matching counts banner */}
      {value && value.trim() !== "" && (
        <div className="mt-2 text-xs md:text-sm text-slate-400 flex items-center gap-1.5 px-2 animate-in fade-in slide-in-from-top-1 duration-200">
          <span>Search results:</span>
          <span className="font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-md border border-indigo-500/20">
            {matchCount} {matchCount === 1 ? "note" : "notes"}
          </span>
        </div>
      )}
    </div>
  );
}
