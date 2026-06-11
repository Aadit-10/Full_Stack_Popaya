import React from "react";
import { AlertTriangle } from "lucide-react";

/**
 * A beautiful, touch-friendly, glassmorphic modal dialog to confirm destructive actions.
 */
export default function ConfirmDialog({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = "Delete Note",
  cancelText = "Cancel"
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm transition-all duration-300">
      <div 
        className="w-full max-w-md p-6 rounded-2xl glass-panel border border-rose-500/20 shadow-2xl animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-rose-500/10 rounded-xl text-rose-400 shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 
              id="confirm-dialog-title" 
              className="text-lg font-bold text-white tracking-wide"
            >
              {title}
            </h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              {message}
            </p>
          </div>
        </div>
        
        {/* Buttons: Full width stacked on mobile, row on wider screens, min-height 44px */}
        <div className="mt-6 flex flex-col sm:flex-row justify-end gap-3 sm:gap-2">
          <button
            onClick={onCancel}
            type="button"
            className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 text-sm font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-600"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            type="button"
            className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 text-sm font-semibold rounded-xl bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-950/30 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-rose-500"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
