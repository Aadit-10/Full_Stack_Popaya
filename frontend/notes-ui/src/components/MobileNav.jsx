import React from "react";
import { Menu, X, Hash, BookOpen } from "lucide-react";

/**
 * Responsive navigation sidebar.
 * Acts as a hamburger drawer on mobile, and a sticky sidebar on large screens.
 */
export default function MobileNav({ tags, activeTag, onSelectTag, isOpen, setIsOpen }) {
  return (
    <>
      {/* Mobile/Tablet Top Header (hidden on desktop) */}
      <header className="lg:hidden h-16 px-4 bg-slate-950/85 backdrop-blur-md border-b border-slate-900 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsOpen(true)}
            type="button"
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition-colors focus:outline-none"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-extrabold text-white text-sm shadow-md shadow-indigo-500/20">
              P
            </span>
            <span className="font-extrabold text-white text-base tracking-wider">
              Popaya Notes
            </span>
          </div>
        </div>
      </header>

      {/* Backdrop overlay for mobile drawer */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs transition-opacity duration-300"
          aria-hidden="true"
        ></div>
      )}

      {/* Sidebar (drawer on mobile, side panel on desktop) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-950 border-r border-slate-900 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-0 lg:w-64 lg:h-[100vh] flex flex-col justify-between ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6">
          {/* Drawer Header (mobile only) */}
          <div className="lg:hidden flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-extrabold text-white">
                P
              </span>
              <span className="font-extrabold text-white text-base tracking-wider">
                Popaya Notes
              </span>
            </div>
            
            <button
              onClick={() => setIsOpen(false)}
              type="button"
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition-colors focus:outline-none"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Desktop Logo Header (hidden on mobile) */}
          <div className="hidden lg:flex items-center gap-2.5 mb-8">
            <span className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center font-extrabold text-white text-base shadow-lg shadow-indigo-500/30">
              P
            </span>
            <span className="font-extrabold text-white text-lg tracking-wider">
              Popaya Notes
            </span>
          </div>

          {/* Navigation Items */}
          <div className="space-y-6">
            <div>
              <h4 className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">
                Main
              </h4>
              
              <nav className="space-y-1">
                <button
                  onClick={() => {
                    onSelectTag("");
                    setIsOpen(false);
                  }}
                  type="button"
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-semibold transition-all duration-200 focus:outline-none ${
                    !activeTag
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/30"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
                  }`}
                >
                  <BookOpen className="w-4.5 h-4.5 shrink-0" />
                  <span>All Notes</span>
                </button>
              </nav>
            </div>

            {/* Tags navigation section */}
            <div>
              <h4 className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">
                Tags
              </h4>
              
              <nav className="space-y-1 max-h-[60vh] overflow-y-auto pr-1">
                {tags && tags.length > 0 ? (
                  tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => {
                        onSelectTag(tag);
                        setIsOpen(false);
                      }}
                      type="button"
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-semibold transition-all duration-200 focus:outline-none ${
                        activeTag === tag
                          ? "bg-indigo-500/10 border border-indigo-500/20 text-indigo-400"
                          : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
                      }`}
                    >
                      <Hash className="w-4 h-4 shrink-0 text-slate-500" />
                      <span className="truncate">#{tag}</span>
                    </button>
                  ))
                ) : (
                  <div className="px-3 py-2 text-xs italic text-slate-600">
                    No tags available
                  </div>
                )}
              </nav>
            </div>
          </div>
        </div>

        {/* Footer info (aligned bottom) */}
        <div className="p-6 border-t border-slate-900">
          <p className="text-[10px] text-slate-650 text-center font-medium tracking-wide">
            © 2026 Popaya Notes
          </p>
        </div>
      </aside>
    </>
  );
}
