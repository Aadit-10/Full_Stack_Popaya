# Full Stack Notes Application

A comprehensive full-stack notes management system with a debugging assignment. This project demonstrates modern web development practices using Node.js, Express, React, and SQLite.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Assignment Tasks](#assignment-tasks)
- [API Documentation](#api-documentation)
- [Frontend Features](#frontend-features)
- [Technologies Used](#technologies-used)

---

## Project Overview

This project consists of three main components:

1. **Core Task**: Debug a buggy Express.js application
2. **Backend Task**: A fully functional Notes Management API with SQLite
3. **Frontend Task**: A modern React frontend for the notes application

---

## Project Structure

```
fullstacktask/
├── core/
│   └── buggy-code/
│       └── debugging-assignment.js    # Core debugging task
├── backend/
│   └── notes-api/
│       ├── app.js                     # Express app configuration
│       ├── server.js                  # Server entry point
│       ├── controllers/
│       │   └── notesController.js     # Business logic
│       ├── routes/
│       │   └── notes.js               # API routes
│       ├── middleware/
│       │   └── errorHandler.js        # Error handling
│       ├── db/
│       │   └── database.js            # SQLite database setup
│       └── package.json
└── frontend/
    └── notes-ui/
        ├── src/
        │   ├── components/            # React components
        │   ├── pages/                 # Page components
        │   ├── hooks/                 # Custom React hooks
        │   └── utils/                 # Utility functions
        ├── index.html
        └── package.json
```

---

## Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- **Git** (optional, for version control)

---

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd fullstacktask
```

### 2. Install Backend Dependencies

```bash
cd backend/notes-api
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../../frontend/notes-ui
npm install
```

---

## Running the Application

### Core Task (Debugging Assignment)

```bash
cd core/buggy-code
node debugging-assignment.js
```

The server will start on `http://localhost:3000`

### Backend (Notes API)

```bash
cd backend/notes-api

# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The API server will start on `http://localhost:5000`

### Frontend (Notes UI)

```bash
cd frontend/notes-ui

# Development mode
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

The frontend will start on `http://localhost:5173`

---

## Assignment Tasks

### 1. Core Task (Mandatory)

**Location**: `core/buggy-code/debugging-assignment.js`

Fix the bugs in the provided Express.js application and ensure it runs correctly. The application includes:

- User management endpoints
- Notes CRUD operations
- Authentication endpoint
- Various utility endpoints

**Common Issues to Look For**:
- Incorrect HTTP status codes
- Missing error handling
- Logic errors in data manipulation
- Unused functions
- Incorrect comparison operators

### 2. Backend Task (Optional)

**Location**: `backend/notes-api/`

A complete Notes Management System API with the following features:

- **RESTful API** with full CRUD operations
- **SQLite Database** for data persistence
- **Search Functionality** - Search notes by title and content
- **Tag System** - Organize notes with tags
- **Pin Feature** - Pin important notes to the top
- **Auto-seeding** - Sample data on first run
- **Error Handling** - Centralized error middleware

### 3. Frontend Task (Optional)

**Location**: `frontend/notes-ui/`

A modern React application featuring:

- **Responsive Design** - Mobile-first approach with TailwindCSS
- **Real-time Search** - Debounced search functionality
- **Tag Filtering** - Filter notes by tags
- **Markdown Support** - Render markdown content
- **Pin/Unpin** - Toggle note importance
- **Dark Theme** - Modern dark UI design
- **Custom Hooks** - Reusable state management

---

## API Documentation

### Base URL
```
http://localhost:5000
```

### Endpoints

#### Get All Notes
```http
GET /notes
GET /api/notes
```

**Query Parameters**:
- `q` (string): Search query for title and content
- `tag` (string): Filter by tag

**Response**:
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": "uuid",
      "title": "Note Title",
      "content": "Note content",
      "tags": ["tag1", "tag2"],
      "isPinned": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### Get Note by ID
```http
GET /notes/:id
GET /api/notes/:id
```

#### Create Note
```http
POST /notes
POST /api/notes
Content-Type: application/json
```

**Request Body**:
```json
{
  "title": "Note Title",
  "content": "Note content",
  "tags": ["tag1", "tag2"],
  "isPinned": false
}
```

#### Update Note
```http
PUT /notes/:id
PUT /api/notes/:id
Content-Type: application/json
```

**Request Body**:
```json
{
  "title": "Updated Title",
  "content": "Updated content",
  "tags": ["new-tag"],
  "isPinned": true
}
```

#### Delete Note
```http
DELETE /notes/:id
DELETE /api/notes/:id
```

---

## Frontend Features

### Components

- **NoteCard**: Display individual note with actions
- **NotesList**: Grid layout for notes
- **CreateEditNote**: Form for creating/editing notes
- **SearchBar**: Search input with debouncing
- **MobileNav**: Mobile navigation menu
- **ConfirmDialog**: Confirmation modal for destructive actions

### Custom Hooks

- **useNotes**: Manages notes state and CRUD operations
- **useSearch**: Debounced search functionality

### Pages

- **NotesListPage**: Main notes listing with search and filters
- **CreateEditPage**: Create/edit note form

---

## Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **SQLite** (node:sqlite) - Embedded database
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Marked** - Markdown parser

---

## Development Notes

### Database
The SQLite database (`notes.db`) is automatically created in the `backend/notes-api/` directory on first run. Sample data is seeded if the database is empty.

### API Configuration
The frontend is configured to connect to `http://localhost:5000`. To change the backend URL, modify `API_BASE` in `frontend/notes-ui/src/utils/api.js`.

### Error Handling
Both backend and frontend have comprehensive error handling:
- Backend: Centralized error middleware with logging
- Frontend: Global error banner and try-catch blocks in API calls

---