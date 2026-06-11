const db = require("../db/database");
const crypto = require("crypto");

/**
 * GET /notes
 * Retrieve all notes, with optional search (q) and tag filter.
 * Sorted: Pinned first, then by updatedAt descending.
 */
exports.getNotes = (req, res, next) => {
  try {
    const { q, tag } = req.query;
    
    let queryStr = "SELECT * FROM notes";
    const params = [];
    const conditions = [];

    if (q && q.trim() !== "") {
      const searchPattern = `%${q.trim()}%`;
      conditions.push("(title LIKE ? OR content LIKE ?)");
      params.push(searchPattern, searchPattern);
    }

    if (conditions.length > 0) {
      queryStr += " WHERE " + conditions.join(" AND ");
    }

    // Always sort by pinned first, then by most recently updated
    queryStr += " ORDER BY isPinned DESC, updatedAt DESC";

    const stmt = db.prepare(queryStr);
    let notes = stmt.all(...params);

    // Map database integers (0, 1) to boolean values for JSON client
    notes = notes.map(note => ({
      ...note,
      isPinned: note.isPinned === 1,
      tags: JSON.parse(note.tags || "[]")
    }));

    // Filter by tag if requested
    if (tag && tag.trim() !== "") {
      const filterTag = tag.trim().toLowerCase();
      notes = notes.filter(note => 
        note.tags.some(t => t.toLowerCase() === filterTag)
      );
    }

    res.json({
      success: true,
      count: notes.length,
      data: notes
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /notes/:id
 * Retrieve a single note by its ID.
 */
exports.getNoteById = (req, res, next) => {
  try {
    const { id } = req.params;
    
    const stmt = db.prepare("SELECT * FROM notes WHERE id = ?");
    const note = stmt.get(id);

    if (!note) {
      return res.status(404).json({
        success: false,
        error: "Note not found"
      });
    }

    // Format response
    const formattedNote = {
      ...note,
      isPinned: note.isPinned === 1,
      tags: JSON.parse(note.tags || "[]")
    };

    res.json({
      success: true,
      data: formattedNote
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /notes
 * Create a new note. Validate that title is present and not empty.
 */
exports.createNote = (req, res, next) => {
  try {
    const { title, content, tags, isPinned } = req.body;

    // Backend validation for title
    if (!title || title.trim() === "") {
      return res.status(400).json({
        success: false,
        error: "Title must not be empty"
      });
    }

    const id = crypto.randomUUID();
    const cleanTitle = title.trim();
    const cleanContent = content ? content.trim() : "";
    
    // Ensure tags is a valid array of strings
    const tagsArray = Array.isArray(tags) 
      ? tags.map(t => String(t).trim()).filter(Boolean)
      : [];
    const tagsJson = JSON.stringify(tagsArray);

    const pinnedInt = isPinned ? 1 : 0;
    const now = new Date().toISOString();

    const stmt = db.prepare(`
      INSERT INTO notes (id, title, content, tags, isPinned, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(id, cleanTitle, cleanContent, tagsJson, pinnedInt, now, now);

    res.status(201).json({
      success: true,
      data: {
        id,
        title: cleanTitle,
        content: cleanContent,
        tags: tagsArray,
        isPinned: pinnedInt === 1,
        createdAt: now,
        updatedAt: now
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /notes/:id
 * Update an existing note. Automatically updates updatedAt timestamp.
 */
exports.updateNote = (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, content, tags, isPinned } = req.body;

    // Find existing note
    const getStmt = db.prepare("SELECT * FROM notes WHERE id = ?");
    const existingNote = getStmt.get(id);

    if (!existingNote) {
      return res.status(404).json({
        success: false,
        error: "Note not found"
      });
    }

    // Validate title if it is being updated
    if (title !== undefined && title.trim() === "") {
      return res.status(400).json({
        success: false,
        error: "Title must not be empty"
      });
    }

    const updatedTitle = title !== undefined ? title.trim() : existingNote.title;
    const updatedContent = content !== undefined ? content.trim() : existingNote.content;
    
    let updatedTagsJson = existingNote.tags;
    let updatedTagsArray = JSON.parse(existingNote.tags || "[]");
    if (tags !== undefined) {
      updatedTagsArray = Array.isArray(tags) 
        ? tags.map(t => String(t).trim()).filter(Boolean)
        : [];
      updatedTagsJson = JSON.stringify(updatedTagsArray);
    }

    const updatedPinnedInt = isPinned !== undefined 
      ? (isPinned ? 1 : 0)
      : existingNote.isPinned;

    const now = new Date().toISOString();

    const updateStmt = db.prepare(`
      UPDATE notes 
      SET title = ?, content = ?, tags = ?, isPinned = ?, updatedAt = ?
      WHERE id = ?
    `);

    updateStmt.run(updatedTitle, updatedContent, updatedTagsJson, updatedPinnedInt, now, id);

    res.json({
      success: true,
      data: {
        id,
        title: updatedTitle,
        content: updatedContent,
        tags: updatedTagsArray,
        isPinned: updatedPinnedInt === 1,
        createdAt: existingNote.createdAt,
        updatedAt: now
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /notes/:id
 * Delete a note. Returns confirmation message.
 */
exports.deleteNote = (req, res, next) => {
  try {
    const { id } = req.params;

    // Find existing note
    const getStmt = db.prepare("SELECT * FROM notes WHERE id = ?");
    const existingNote = getStmt.get(id);

    if (!existingNote) {
      return res.status(404).json({
        success: false,
        error: "Note not found"
      });
    }

    const deleteStmt = db.prepare("DELETE FROM notes WHERE id = ?");
    deleteStmt.run(id);

    res.json({
      success: true,
      message: "Note deleted successfully",
      data: {
        id
      }
    });
  } catch (error) {
    next(error);
  }
};
