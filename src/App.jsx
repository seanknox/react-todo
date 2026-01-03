import { useState } from 'react'
import './App.css'

const filters = ['all', 'active', 'completed']

export default function App() {
  const [filter, setFilter] = useState('all')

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
          />
          <button type="button">Add</button>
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

        <p className="empty">No tasks yet</p>
      </main>
    </div>
  )
}
