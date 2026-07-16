# Momentum — Task Tracker

**Authors:** Aakash, Shivanshu, Aditya
**Course:** B.Tech, RKGIT Ghaziabad
**Tech stack:** React (Vite) + localStorage

A single-page task tracker that lets a user add, edit, complete, and prioritize
their daily tasks. No backend or database — all data is saved in the browser
using `localStorage`, so tasks stay even after closing and reopening the tab.

## Why this design

I wanted the tracker to feel less like a generic dashboard and more like a
personal notebook — so I used a warm paper-like background with a serif
heading font (Fraunces) and a monospace font for tags/labels. Each task card
has a colored left border based on its priority (red/amber/green), so
priority is readable at a glance without needing to read every tag.

## Features
- Add, edit, and delete tasks
- Mark tasks as complete (with a checkmark animation)
- Priority levels — High / Medium / Low — shown as colored tags and card borders
- Filter tasks by All / Active / Completed
- Task data persists across page refreshes using `localStorage`
- Fully responsive (works on mobile screen sizes too)

## Project structure
```
src/
  App.jsx      → all task logic (add / edit / delete / complete / filter)
  App.css      → all styling and the color/typography system
  main.jsx     → React entry point, mounts App into index.html
index.html     → page shell + Google Fonts import
```

## How it works
- All tasks live in a single React state array, managed with `useState`.
- A `useEffect` hook watches that array and writes it to `localStorage`
  every time it changes, so nothing is lost on refresh.
- On first load, `loadTasks()` reads back whatever was last saved.
- Each task is stored as an object:
  `{ id, title, priority, completed, createdAt }`
- Editing is handled by tracking an `editingId` in state — when a task's id
  matches it, that task renders an input box instead of plain text.

## Run locally
```
npm install
npm run dev
```
Then open the local URL shown in the terminal (usually `http://localhost:5173`).

## Possible future improvements
- Due dates with reminders
- Backend + database (MongoDB) so tasks sync across devices
- Drag-and-drop reordering
- Categories/tags for grouping tasks by project