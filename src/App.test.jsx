import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Portfolio Settings form', () => {
  it('shows required errors for an empty submission', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText(/display name is required/i)).toBeInTheDocument()
    expect(screen.getByText(/professional title is required/i)).toBeInTheDocument()
    expect(screen.getByText(/email address is required/i)).toBeInTheDocument()
    expect(screen.getByText(/short bio is required/i)).toBeInTheDocument()
  })

  it('rejects whitespace-only values', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText(/display name/i), '   ')
    await user.type(screen.getByLabelText(/professional title/i), '   ')
    await user.type(screen.getByLabelText(/email address/i), '   ')
    await user.type(screen.getByLabelText(/short bio/i), '   ')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText(/display name is required/i)).toBeInTheDocument()
    expect(screen.getByText(/professional title is required/i)).toBeInTheDocument()
    expect(screen.getByText(/email address is required/i)).toBeInTheDocument()
    expect(screen.getByText(/short bio is required/i)).toBeInTheDocument()
  })

  it('rejects invalid email and website values', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText(/display name/i), 'Ava Chen')
    await user.type(screen.getByLabelText(/professional title/i), 'Product Designer')
    await user.type(screen.getByLabelText(/email address/i), 'not-an-email')
    await user.type(screen.getByLabelText(/website/i), 'example.com')
    await user.type(screen.getByLabelText(/short bio/i), 'I build thoughtful product experiences for ambitious teams.')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText(/enter a valid email address/i)).toBeInTheDocument()
    expect(screen.getByText(/use a complete http:\/\/ or https:\/\/ url/i)).toBeInTheDocument()
  })

  it('accepts a blank optional website', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText(/display name/i), 'Ava Chen')
    await user.type(screen.getByLabelText(/professional title/i), 'Product Designer')
    await user.type(screen.getByLabelText(/email address/i), 'ava@example.com')
    await user.type(screen.getByLabelText(/short bio/i), 'I build thoughtful product experiences for ambitious teams.')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByRole('status')).toHaveTextContent(/settings saved successfully/i)
  })

  it('shows a success message for valid values', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText(/display name/i), 'Ava Chen')
    await user.type(screen.getByLabelText(/professional title/i), 'Product Designer')
    await user.type(screen.getByLabelText(/email address/i), 'ava@example.com')
    await user.type(screen.getByLabelText(/website/i), 'https://ava.dev')
    await user.selectOptions(screen.getByLabelText(/theme/i), 'midnight')
    await user.type(screen.getByLabelText(/short bio/i), 'I build thoughtful product experiences for ambitious teams.')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByRole('status')).toHaveTextContent(/settings saved successfully/i)
  })

  it('focuses the first invalid field', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByLabelText(/display name/i)).toHaveFocus()
  })

  it('removes the success message after editing', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText(/display name/i), 'Ava Chen')
    await user.type(screen.getByLabelText(/professional title/i), 'Product Designer')
    await user.type(screen.getByLabelText(/email address/i), 'ava@example.com')
    await user.type(screen.getByLabelText(/short bio/i), 'I build thoughtful product experiences for ambitious teams.')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByRole('status')).toHaveTextContent(/settings saved successfully/i)

    await user.clear(screen.getByLabelText(/display name/i))
    await user.type(screen.getByLabelText(/display name/i), 'Ava')

    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })
})
