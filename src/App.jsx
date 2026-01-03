import { useEffect, useMemo, useState } from 'react'
import './App.css'

const filters = ['all', 'active', 'completed']
const STORAGE_KEY = 'react-todo.items'

const createId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : String(Date.now())

const readTodos = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)

  const startEdit = () => {
    setDraft(todo.text)
    setIsEditing(true)
  }

  const handleSave = () => {
    onUpdate(todo.id, draft)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setDraft(todo.text)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
        <input
          aria-label="Edit task"
          className="edit-input"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <div className="actions">
          <button type="button" className="primary" onClick={handleSave}>
            Save
          </button>
          <button type="button" className="ghost" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </li>
    )
  }

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <label className="todo-main">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={todo.text}
        />
        <span>{todo.text}</span>
      </label>
      <div className="actions">
        <button
          type="button"
          className="ghost"
          aria-label={`Edit ${todo.text}`}
          onClick={startEdit}
        >
          Edit
        </button>
        <button
          type="button"
          className="icon-button"
          aria-label={`Delete ${todo.text}`}
          onClick={() => onDelete(todo.id)}
        >
          Delete
        </button>
      </div>
    </li>
  )
}

export default function App() {
  const [filter, setFilter] = useState('all')
  const [todos, setTodos] = useState(() => readTodos())
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const visibleTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((todo) => !todo.completed)
    if (filter === 'completed') return todos.filter((todo) => todo.completed)
    return todos
  }, [filter, todos])

  const handleAdd = () => {
    const trimmed = inputValue.trim()
    if (!trimmed) return

    setTodos((prev) => [
      { id: createId(), text: trimmed, completed: false },
      ...prev
    ])
    setInputValue('')
  }

  const handleToggle = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const handleUpdate = (id, text) => {
    const trimmed = text.trim()
    if (!trimmed) return

    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: trimmed } : todo))
    )
  }

  return (
    <div className="app">
      <main className="card">
        <header className="header">
          <h1>Todo List</h1>
        </header>

        <section className="input-row">
          <input
            aria-label="New task"
            placeholder="Add a task"
            type="text"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
          />
          <button type="button" onClick={handleAdd}>
            Add
          </button>
        </section>

        <section className="filters" aria-label="Filters">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              className={filter === name ? 'active' : ''}
              onClick={() => setFilter(name)}
            >
              {name[0].toUpperCase() + name.slice(1)}
            </button>
          ))}
        </section>

        {visibleTodos.length === 0 ? (
          <p className="empty">No tasks yet</p>
        ) : (
          <ul className="todo-list">
            {visibleTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onUpdate={handleUpdate}
              />
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
