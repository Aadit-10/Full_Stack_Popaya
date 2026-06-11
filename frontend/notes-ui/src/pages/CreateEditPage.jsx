import React from "react";
import CreateEditNote from "../components/CreateEditNote";

/**
 * Page wrapper component to display the note creation/editing form.
 */
export default function CreateEditPage({ note, onSave, onCancel }) {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-0 md:p-4">
      <CreateEditNote
        note={note}
        onSave={onSave}
        onCancel={onCancel}
      />
    </div>
  );
}
