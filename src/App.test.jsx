import { render, screen } from '@testing-library/react'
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
