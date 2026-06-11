const API_BASE = "http://localhost:5000";

/**
 * Helper utility to send fetch requests to backend with error handling.
 */
async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const headers = {
    "Content-Type": "application/json",
    ...options.headers
  };

  try {
    const response = await fetch(url, { ...options, headers });
    
    // Attempt to parse JSON error message if any
    let errorData = null;
    if (!response.ok) {
      try {
        errorData = await response.json();
      } catch (e) {
        // Fallback if not JSON
      }
      
      const errMsg = errorData?.error || `HTTP error! status: ${response.status}`;
      throw new Error(errMsg);
    }

    return await response.json();
  } catch (error) {
    console.error(`API Request failed on ${url}:`, error);
    throw error;
  }
}

export const api = {
  /**
   * Fetch all notes with text query (q) and tag filtering
   */
  getNotes: (q = "", tag = "") => {
    const params = new URLSearchParams();
    if (q && q.trim() !== "") params.append("q", q.trim());
    if (tag && tag.trim() !== "") params.append("tag", tag.trim());
    
    const queryStr = params.toString() ? `?${params.toString()}` : "";
    return request(`/notes${queryStr}`);
  },

  /**
   * Fetch a single note by ID
   */
  getNoteById: (id) => request(`/notes/${id}`),

  /**
   * Create a new note
   */
  createNote: (noteData) => request("/notes", {
    method: "POST",
    body: JSON.stringify(noteData)
  }),

  /**
   * Update a note by ID
   */
  updateNote: (id, noteData) => request(`/notes/${id}`, {
    method: "PUT",
    body: JSON.stringify(noteData)
  }),

  /**
   * Delete a note by ID
   */
  deleteNote: (id) => request(`/notes/${id}`, {
    method: "DELETE"
  })
};
