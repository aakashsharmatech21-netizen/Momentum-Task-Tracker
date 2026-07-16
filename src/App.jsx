import { useState, useEffect } from 'react'

const PRIORITIES = [
  { id: 'high', label: 'High' },
  { id: 'medium', label: 'Medium' },
  { id: 'low', label: 'Low' },
]

const STORAGE_KEY = 'momentum-tasks'

// Load whatever was saved last time the browser was open.
// If nothing is there yet (first visit), start with an empty list.
function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('medium')
  const [filter, setFilter] = useState('all') // all | active | completed
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')

  // Every time `tasks` changes, save the new list to localStorage
  // so it survives a page refresh.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  function addTask(e) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return

    const newTask = {
      id: Date.now(),
      title: trimmed,
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    setTasks((prev) => [newTask, ...prev])
    setTitle('')
    setPriority('medium')
  }

  function toggleComplete(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  function startEdit(task) {
    setEditingId(task.id)
    setEditText(task.title)
  }

  function saveEdit(id) {
    const trimmed = editText.trim()
    if (!trimmed) return
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title: trimmed } : t))
    )
    setEditingId(null)
    setEditText('')
  }

  function cancelEdit() {
    setEditingId(null)
    setEditText('')
  }

  const visibleTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const total = tasks.length
  const completedCount = tasks.filter((t) => t.completed).length
  const activeCount = total - completedCount

  return (
    <div className="page">
      <header className="hero">
        <p className="hero-eyebrow">Daily log</p>
        <h1 className="hero-title">Momentum</h1>
        <p className="hero-sub">Small tasks, tracked in one quiet place.</p>
      </header>

      <div className="layout">
        {/* ----- Sidebar: stats + filters ----- */}
        <aside className="sidebar">
          <div className="stat-block">
            <span className="stat-number">{total}</span>
            <span className="stat-label">total tasks</span>
          </div>
          <div className="stat-row">
            <div className="stat-chip">
              <span className="dot dot-active" />
              {activeCount} active
            </div>
            <div className="stat-chip">
              <span className="dot dot-done" />
              {completedCount} done
            </div>
          </div>

          <nav className="filter-nav">
            {['all', 'active', 'completed'].map((f) => (
              <button
                key={f}
                className={`filter-btn ${filter === f ? 'is-active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f[0].toUpperCase() + f.slice(1)}
              </button>
            ))}
          </nav>
        </aside>

        {/* ----- Main column: add form + task list ----- */}
        <main className="main">
          <form className="add-form" onSubmit={addTask}>
            <input
              className="add-input"
              type="text"
              placeholder="What needs doing?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <div className="priority-picker">
              {PRIORITIES.map((p) => (
                <button
                  type="button"
                  key={p.id}
                  className={`priority-pill priority-${p.id} ${
                    priority === p.id ? 'is-selected' : ''
                  }`}
                  onClick={() => setPriority(p.id)}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <button type="submit" className="add-btn">
              Add task
            </button>
          </form>

          <ul className="task-list">
            {visibleTasks.length === 0 && (
              <li className="empty-state">
                {filter === 'all'
                  ? 'Nothing here yet — add your first task above.'
                  : `No ${filter} tasks right now.`}
              </li>
            )}

            {visibleTasks.map((task) => (
              <li
                key={task.id}
                className={`task-card priority-${task.priority} ${
                  task.completed ? 'is-completed' : ''
                }`}
              >
                <button
                  className="checkbox"
                  onClick={() => toggleComplete(task.id)}
                  aria-label="Toggle complete"
                >
                  {task.completed && (
                    <svg viewBox="0 0 24 24" className="check-icon">
                      <path
                        d="M4 12.5L9.5 18L20 6.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>

                {editingId === task.id ? (
                  <input
                    className="edit-input"
                    autoFocus
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEdit(task.id)
                      if (e.key === 'Escape') cancelEdit()
                    }}
                    onBlur={() => saveEdit(task.id)}
                  />
                ) : (
                  <span className="task-title">{task.title}</span>
                )}

                <span className={`priority-tag priority-${task.priority}`}>
                  {task.priority}
                </span>

                <div className="task-actions">
                  {editingId === task.id ? (
                    <button className="icon-btn" onClick={() => saveEdit(task.id)}>
                      Save
                    </button>
                  ) : (
                    <button className="icon-btn" onClick={() => startEdit(task)}>
                      Edit
                    </button>
                  )}
                  <button
                    className="icon-btn icon-btn-danger"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </main>
      </div>
    </div>
  )
}
