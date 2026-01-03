import { useMemo, useState } from 'react'
import './App.css'

const filters = ['all', 'active', 'completed']

const createId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : String(Date.now())

export default function App() {
  const [filter, setFilter] = useState('all')
  const [todos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState('')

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
              <li
                key={todo.id}
                className={`todo-item ${todo.completed ? 'completed' : ''}`}
              >
                <label className="todo-main">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => handleToggle(todo.id)}
                    aria-label={todo.text}
                  />
                  <span>{todo.text}</span>
                </label>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
