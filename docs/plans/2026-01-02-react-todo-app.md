# React Todo App Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a Vite React todo app with add, toggle, delete, edit, filters, and localStorage persistence plus automated tests.

**Architecture:** Single-page React app with `App` owning state and persistence. UI split into `TodoInput`, `TodoList`, and `TodoItem` components. LocalStorage load via state initializer; save via effect.

**Tech Stack:** React 19, Vite 7, Vitest, React Testing Library, user-event, jsdom.

### Task 1: Add test tooling

**Files:**
- Modify: `package.json`
- Modify: `vite.config.js`
- Create: `src/test/setup.js`

**Step 1: Add test dependencies and script**

Update `package.json` to include a test script and devDependencies:

```json
{
  "name": "app",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview",
    "test": "vitest"
  },
  "dependencies": {
    "react": "^19.2.0",
    "react-dom": "^19.2.0"
  },
  "devDependencies": {
    "@eslint/js": "^9.39.1",
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.0.1",
    "@testing-library/user-event": "^14.5.2",
    "@types/react": "^19.2.5",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^5.1.1",
    "eslint": "^9.39.1",
    "eslint-plugin-react-hooks": "^7.0.1",
    "eslint-plugin-react-refresh": "^0.4.24",
    "globals": "^16.5.0",
    "jsdom": "^25.0.1",
    "vite": "^7.2.4",
    "vitest": "^2.1.8"
  }
}
```

Run:
```bash
npm install
```

**Step 2: Configure Vitest in Vite config**

Update `vite.config.js`:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js'
  }
})
```

**Step 3: Add test setup file**

Create `src/test/setup.js`:

```js
import '@testing-library/jest-dom'
```

**Step 4: Commit**

```bash
git add package.json vite.config.js src/test/setup.js
 git commit -m "chore: add vitest and testing library"
```

### Task 2: Render app shell

**Files:**
- Create: `src/App.test.jsx`
- Modify: `src/App.jsx`
- Modify: `src/App.css`
- Modify: `src/index.css`

**Step 1: Write the failing test**

Create `src/App.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react'
import App from './App'

test('renders todo app shell', () => {
  render(<App />)

  expect(screen.getByRole('heading', { name: /todo/i })).toBeInTheDocument()
  expect(screen.getByRole('textbox', { name: /new task/i })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /all/i })).toBeInTheDocument()
  expect(screen.getByText(/no tasks yet/i)).toBeInTheDocument()
})
```

**Step 2: Run test to verify it fails**

Run:
```bash
npm test -- src/App.test.jsx
```
Expected: FAIL because the default App component doesn’t render this structure.

**Step 3: Write minimal implementation**

Replace `src/App.jsx` with:

```jsx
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
```

Replace `src/App.css` with:

```css
:root {
  color: #1b1f24;
}

.app {
  min-height: 100vh;
  background: radial-gradient(circle at top, #f2f6ff 0%, #f7f3ec 45%, #fefcf9 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 16px;
}

.card {
  width: min(720px, 100%);
  background: #ffffff;
  border-radius: 20px;
  padding: 28px;
  box-shadow: 0 18px 50px rgba(20, 22, 26, 0.15);
}

.header h1 {
  font-size: 2.2rem;
  margin: 0 0 16px;
  letter-spacing: -0.02em;
}

.input-row {
  display: flex;
  gap: 12px;
}

.input-row input {
  flex: 1;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid #d0d6dd;
  font-size: 1rem;
}

.input-row button {
  padding: 12px 18px;
  border-radius: 12px;
  border: none;
  background: #1f3aa7;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}

.filters {
  margin-top: 16px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filters button {
  border-radius: 999px;
  border: 1px solid #d6dbe3;
  padding: 6px 14px;
  background: #f5f6f8;
  cursor: pointer;
}

.filters button.active {
  background: #1f3aa7;
  color: #fff;
  border-color: #1f3aa7;
}

.empty {
  margin: 24px 0 0;
  color: #6c727a;
}
```

Replace `src/index.css` with:

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: 'Space Grotesk', system-ui, sans-serif;
}
```

**Step 4: Run test to verify it passes**

Run:
```bash
npm test -- src/App.test.jsx
```
Expected: PASS

**Step 5: Commit**

```bash
git add src/App.jsx src/App.css src/index.css src/App.test.jsx
 git commit -m "feat: render todo app shell"
```

### Task 3: Add todo creation

**Files:**
- Modify: `src/App.test.jsx`
- Modify: `src/App.jsx`

**Step 1: Write the failing test**

Append to `src/App.test.jsx`:

```jsx
import userEvent from '@testing-library/user-event'

test('adds a todo item', async () => {
  const user = userEvent.setup()
  render(<App />)

  const input = screen.getByRole('textbox', { name: /new task/i })
  await user.type(input, 'Buy milk')
  await user.click(screen.getByRole('button', { name: /add/i }))

  expect(screen.getByRole('list')).toBeInTheDocument()
  expect(screen.getByText('Buy milk')).toBeInTheDocument()
  expect(input).toHaveValue('')
})
```

**Step 2: Run test to verify it fails**

Run:
```bash
npm test -- src/App.test.jsx
```
Expected: FAIL because list and add behavior do not exist.

**Step 3: Write minimal implementation**

Update `src/App.jsx` to add state, list rendering, and add handler:

```jsx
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
              <li key={todo.id} className="todo-item">
                <span>{todo.text}</span>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
```

**Step 4: Run test to verify it passes**

Run:
```bash
npm test -- src/App.test.jsx
```
Expected: PASS

**Step 5: Commit**

```bash
git add src/App.jsx src/App.test.jsx
 git commit -m "feat: add todo creation"
```

### Task 4: Toggle completion

**Files:**
- Modify: `src/App.test.jsx`
- Modify: `src/App.jsx`
- Modify: `src/App.css`

**Step 1: Write the failing test**

Append to `src/App.test.jsx`:

```jsx
test('toggles completion state', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByRole('textbox', { name: /new task/i }), 'Task A')
  await user.click(screen.getByRole('button', { name: /add/i }))

  const checkbox = screen.getByRole('checkbox', { name: /task a/i })
  await user.click(checkbox)

  const item = screen.getByText('Task A').closest('li')
  expect(item).toHaveClass('completed')
})
```

**Step 2: Run test to verify it fails**

Run:
```bash
npm test -- src/App.test.jsx
```
Expected: FAIL because checkbox and completion class do not exist.

**Step 3: Write minimal implementation**

Update list rendering in `src/App.jsx`:

```jsx
const handleToggle = (id) => {
  setTodos((prev) =>
    prev.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  )
}
```

Replace the `li` inside the list with:

```jsx
<li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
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
```

Update `src/App.css` with:

```css
.todo-list {
  list-style: none;
  padding: 0;
  margin: 20px 0 0;
  display: grid;
  gap: 12px;
}

.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-radius: 14px;
  border: 1px solid #e1e4ea;
  background: #fafbfc;
}

.todo-main {
  display: flex;
  align-items: center;
  gap: 12px;
}

.todo-item.completed span {
  text-decoration: line-through;
  color: #8b9098;
}
```

**Step 4: Run test to verify it passes**

Run:
```bash
npm test -- src/App.test.jsx
```
Expected: PASS

**Step 5: Commit**

```bash
git add src/App.jsx src/App.css src/App.test.jsx
 git commit -m "feat: toggle todo completion"
```

### Task 5: Delete todos

**Files:**
- Modify: `src/App.test.jsx`
- Modify: `src/App.jsx`
- Modify: `src/App.css`

**Step 1: Write the failing test**

Append to `src/App.test.jsx`:

```jsx
test('deletes a todo item', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByRole('textbox', { name: /new task/i }), 'Task B')
  await user.click(screen.getByRole('button', { name: /add/i }))

  await user.click(screen.getByRole('button', { name: /delete task b/i }))
  expect(screen.queryByText('Task B')).not.toBeInTheDocument()
})
```

**Step 2: Run test to verify it fails**

Run:
```bash
npm test -- src/App.test.jsx
```
Expected: FAIL because delete button does not exist.

**Step 3: Write minimal implementation**

Add handler in `src/App.jsx`:

```jsx
const handleDelete = (id) => {
  setTodos((prev) => prev.filter((todo) => todo.id !== id))
}
```

Update list item markup to include a delete button:

```jsx
<button
  type="button"
  className="icon-button"
  aria-label={`Delete ${todo.text}`}
  onClick={() => handleDelete(todo.id)}
>
  Delete
</button>
```

Add button styles in `src/App.css`:

```css
.icon-button {
  border: none;
  background: #ffe3e3;
  color: #b61f1f;
  padding: 6px 10px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
}
```

**Step 4: Run test to verify it passes**

Run:
```bash
npm test -- src/App.test.jsx
```
Expected: PASS

**Step 5: Commit**

```bash
git add src/App.jsx src/App.css src/App.test.jsx
 git commit -m "feat: delete todos"
```

### Task 6: Filter by status

**Files:**
- Modify: `src/App.test.jsx`
- Modify: `src/App.jsx`

**Step 1: Write the failing test**

Append to `src/App.test.jsx`:

```jsx
test('filters active and completed todos', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByRole('textbox', { name: /new task/i }), 'Active task')
  await user.click(screen.getByRole('button', { name: /add/i }))
  await user.type(screen.getByRole('textbox', { name: /new task/i }), 'Done task')
  await user.click(screen.getByRole('button', { name: /add/i }))

  await user.click(screen.getByRole('checkbox', { name: /done task/i }))

  await user.click(screen.getByRole('button', { name: /active/i }))
  expect(screen.getByText('Active task')).toBeInTheDocument()
  expect(screen.queryByText('Done task')).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: /completed/i }))
  expect(screen.getByText('Done task')).toBeInTheDocument()
  expect(screen.queryByText('Active task')).not.toBeInTheDocument()
})
```

**Step 2: Run test to verify it fails**

Run:
```bash
npm test -- src/App.test.jsx
```
Expected: FAIL because filter buttons do not affect list.

**Step 3: Write minimal implementation**

Ensure filter buttons already set state and list uses `visibleTodos` (from Task 3). No code changes beyond confirming `visibleTodos` uses `filter` for list rendering.

**Step 4: Run test to verify it passes**

Run:
```bash
npm test -- src/App.test.jsx
```
Expected: PASS

**Step 5: Commit**

```bash
git add src/App.test.jsx
 git commit -m "test: verify filters"
```

### Task 7: Edit todos

**Files:**
- Modify: `src/App.test.jsx`
- Modify: `src/App.jsx`
- Modify: `src/App.css`

**Step 1: Write the failing test**

Append to `src/App.test.jsx`:

```jsx
test('edits a todo item', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByRole('textbox', { name: /new task/i }), 'Initial')
  await user.click(screen.getByRole('button', { name: /add/i }))

  await user.click(screen.getByRole('button', { name: /edit initial/i }))
  const editor = screen.getByRole('textbox', { name: /edit task/i })
  await user.clear(editor)
  await user.type(editor, 'Updated')
  await user.click(screen.getByRole('button', { name: /save/i }))

  expect(screen.getByText('Updated')).toBeInTheDocument()
})
```

**Step 2: Run test to verify it fails**

Run:
```bash
npm test -- src/App.test.jsx
```
Expected: FAIL because edit UI does not exist.

**Step 3: Write minimal implementation**

In `src/App.jsx`, add update handler:

```jsx
const handleUpdate = (id, text) => {
  const trimmed = text.trim()
  if (!trimmed) return
  setTodos((prev) =>
    prev.map((todo) => (todo.id === id ? { ...todo, text: trimmed } : todo))
  )
}
```

Replace list item markup with component to support editing (inline in file):

```jsx
function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)

  const handleSave = () => {
    onUpdate(todo.id, draft)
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
          <button type="button" className="ghost" onClick={() => setIsEditing(false)}>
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
          onClick={() => setIsEditing(true)}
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
```

In the list render, replace the `li` mapping with:

```jsx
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
```

Update `src/App.css`:

```css
.actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.ghost {
  border: 1px solid #d6dbe3;
  background: #f7f8fa;
  padding: 6px 10px;
  border-radius: 10px;
  cursor: pointer;
}

.primary {
  border: none;
  background: #1f3aa7;
  color: #fff;
  padding: 6px 12px;
  border-radius: 10px;
  cursor: pointer;
}

.edit-input {
  flex: 1;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #cfd6df;
}
```

**Step 4: Run test to verify it passes**

Run:
```bash
npm test -- src/App.test.jsx
```
Expected: PASS

**Step 5: Commit**

```bash
git add src/App.jsx src/App.css src/App.test.jsx
 git commit -m "feat: edit todo items"
```

### Task 8: LocalStorage persistence

**Files:**
- Modify: `src/App.test.jsx`
- Modify: `src/App.jsx`

**Step 1: Write the failing test**

Append to `src/App.test.jsx`:

```jsx
beforeEach(() => {
  window.localStorage.clear()
})

test('loads todos from localStorage', () => {
  window.localStorage.setItem(
    'react-todo.items',
    JSON.stringify([{ id: '1', text: 'Stored', completed: false }])
  )

  render(<App />)

  expect(screen.getByText('Stored')).toBeInTheDocument()
})


test('persists todos to localStorage', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByRole('textbox', { name: /new task/i }), 'Persist me')
  await user.click(screen.getByRole('button', { name: /add/i }))

  const stored = JSON.parse(window.localStorage.getItem('react-todo.items'))
  expect(stored[0].text).toBe('Persist me')
})
```

**Step 2: Run test to verify it fails**

Run:
```bash
npm test -- src/App.test.jsx
```
Expected: FAIL because localStorage isn’t used.

**Step 3: Write minimal implementation**

Update `src/App.jsx` to initialize and persist:

```jsx
const STORAGE_KEY = 'react-todo.items'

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
```

Update state initialization:

```jsx
const [todos, setTodos] = useState(() => readTodos())
```

Add effect near state declarations:

```jsx
useEffect(() => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}, [todos])
```

**Step 4: Run test to verify it passes**

Run:
```bash
npm test -- src/App.test.jsx
```
Expected: PASS

**Step 5: Commit**

```bash
git add src/App.jsx src/App.test.jsx
 git commit -m "feat: persist todos in localStorage"
```

### Task 9: Final UI polish

**Files:**
- Modify: `src/App.css`

**Step 1: Add responsive polish**

Update `src/App.css` with:

```css
@media (max-width: 640px) {
  .card {
    padding: 20px;
  }

  .input-row {
    flex-direction: column;
  }

  .input-row button {
    width: 100%;
  }

  .todo-item {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }

  .actions {
    justify-content: space-between;
  }
}
```

**Step 2: Commit**

```bash
git add src/App.css
 git commit -m "style: refine responsive layout"
```

