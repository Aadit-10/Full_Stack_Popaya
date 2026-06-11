const { DatabaseSync } = require("node:sqlite");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

// Ensure the db folder exists or place db in the project root
const dbPath = path.join(__dirname, "..", "notes.db");

console.log(`Initializing SQLite database at: ${dbPath}`);
const db = new DatabaseSync(dbPath);

// Create the notes table
db.exec(`
  CREATE TABLE IF NOT EXISTS notes (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT,
    tags TEXT,
    isPinned INTEGER DEFAULT 0,
    createdAt TEXT NOT NULL,
    updatedAt TEXT NOT NULL
  )
`);

// Create indexes for performance optimization
db.exec("CREATE INDEX IF NOT EXISTS idx_notes_title ON notes (title)");
db.exec("CREATE INDEX IF NOT EXISTS idx_notes_createdAt ON notes (createdAt)");
db.exec("CREATE INDEX IF NOT EXISTS idx_notes_updatedAt ON notes (updatedAt)");
db.exec("CREATE INDEX IF NOT EXISTS idx_notes_isPinned ON notes (isPinned)");

// Helper to seed sample data if empty
const countStmt = db.prepare("SELECT COUNT(*) as count FROM notes");
const result = countStmt.get();

if (result.count === 0) {
  console.log("Database is empty. Seeding sample notes...");
  const insertStmt = db.prepare(`
    INSERT INTO notes (id, title, content, tags, isPinned, createdAt, updatedAt)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const now = new Date().toISOString();
  const pastDate1 = new Date(Date.now() - 3600000 * 24 * 2).toISOString(); // 2 days ago
  const pastDate2 = new Date(Date.now() - 3600000 * 5).toISOString(); // 5 hours ago

  const sampleNotes = [
    {
      id: crypto.randomUUID(),
      title: "🚀 Getting Started with Notes",
      content: "Welcome to the Notes Management System! You can create, edit, delete, and search notes. Markdown is fully supported in the editor.",
      tags: JSON.stringify(["tutorial", "welcome"]),
      isPinned: 1,
      createdAt: pastDate1,
      updatedAt: pastDate1
    },
    {
      id: crypto.randomUUID(),
      title: "💡 Markdown Quick Guide",
      content: "Here is a quick Markdown cheatsheet:\n\n- **Bold text** or *italic text*\n- # Heading 1\n- ## Heading 2\n- Code block:\n```javascript\nconsole.log('Hello World');\n```\n- Bullet lists",
      tags: JSON.stringify(["guide", "markdown"]),
      isPinned: 0,
      createdAt: pastDate2,
      updatedAt: pastDate2
    },
    {
      id: crypto.randomUUID(),
      title: "🛒 Shopping List",
      content: "- Milk (2L)\n- Organic Eggs (12pk)\n- Fresh Avocados\n- Whole wheat bread\n- Coffee beans (Arabica)",
      tags: JSON.stringify(["personal", "shopping"]),
      isPinned: 0,
      createdAt: now,
      updatedAt: now
    }
  ];

  for (const note of sampleNotes) {
    insertStmt.run(
      note.id,
      note.title,
      note.content,
      note.tags,
      note.isPinned,
      note.createdAt,
      note.updatedAt
    );
  }
  console.log("Successfully seeded database!");
}

module.exports = db;
