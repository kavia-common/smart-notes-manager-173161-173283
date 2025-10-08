# Ocean Notes (Qwik)

A modern notes UI built with Qwik and the Ocean Professional theme.

Features
- Sidebar list with title preview and updated time
- Topbar with New, Delete, and Search (filters list)
- Main editor with title and markdown/plain textarea
- Autosave to local state; persisted via localStorage
- Responsive layout with collapsible behavior on small screens
- Ocean Professional styling: blue primary, amber accents, subtle shadows, rounded corners, soft gradient topbar

Getting started
- Development: npm start
- Preview prod build: npm run preview
- Build: npm run build

Keyboard shortcuts
- N: New note
- Delete: Delete selected note (or Ctrl/Cmd+Backspace)

Structure
- src/styles/theme.css: Theme variables and shared UI primitives
- src/components/topbar.tsx: Top action bar + search
- src/components/sidebar.tsx: Notes list
- src/components/note-editor.tsx: Editor for the selected note
- src/routes/index.tsx: App layout and state management

Environment
- No backend required yet; data is stored in localStorage under key "ocean-notes-v1".

Accessibility
- Focus states for interactive elements
- Buttons and inputs labeled with aria attributes where appropriate
