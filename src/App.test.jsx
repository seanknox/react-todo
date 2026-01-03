import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

test('renders todo app shell', () => {
  render(<App />)

  expect(screen.getByRole('heading', { name: /todo/i })).toBeInTheDocument()
  expect(screen.getByRole('textbox', { name: /new task/i })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /all/i })).toBeInTheDocument()
  expect(screen.getByText(/no tasks yet/i)).toBeInTheDocument()
})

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

test('deletes a todo item', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByRole('textbox', { name: /new task/i }), 'Task B')
  await user.click(screen.getByRole('button', { name: /add/i }))

  await user.click(screen.getByRole('button', { name: /delete task b/i }))
  expect(screen.queryByText('Task B')).not.toBeInTheDocument()
})

test('filters active and completed todos', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByRole('textbox', { name: /new task/i }), 'Active task')
  await user.click(screen.getByRole('button', { name: /add/i }))
  await user.type(screen.getByRole('textbox', { name: /new task/i }), 'Done task')
  await user.click(screen.getByRole('button', { name: /add/i }))

  await user.click(screen.getByRole('checkbox', { name: /done task/i }))

  const filters = screen.getByRole('region', { name: /filters/i })

  await user.click(within(filters).getByRole('button', { name: /active/i }))
  expect(screen.getByText('Active task')).toBeInTheDocument()
  expect(screen.queryByText('Done task')).not.toBeInTheDocument()

  await user.click(within(filters).getByRole('button', { name: /completed/i }))
  expect(screen.getByText('Done task')).toBeInTheDocument()
  expect(screen.queryByText('Active task')).not.toBeInTheDocument()
})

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
