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
