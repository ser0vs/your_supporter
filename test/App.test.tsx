import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from '../src/App'

describe('your supporter app', () => {
  it('renders the title "Your Supporter"', () => {
    render(<App />)
    const titleElement = screen.getByText('Your Supporter')
    expect(titleElement).toBeInTheDocument()
  })

  it('renders all three support buttons in lowercase', () => {
    render(<App />)
    expect(screen.getByRole('button', { name: 'i am tired 🔋' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'idk where to start 🧭' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'i am sinking in tasks 🌊' })).toBeInTheDocument()
  })

  it('shows a support message when "i am tired" is clicked', () => {
    const { container } = render(<App />)
    const button = screen.getByRole('button', { name: 'i am tired 🔋' })
    fireEvent.click(button)
    
    const message = container.querySelector('.support-message')
    expect(message).toBeInTheDocument()
    expect(message?.textContent).toBeTruthy()
  })

  it('shows a support message when "idk where to start" is clicked', () => {
    const { container } = render(<App />)
    const button = screen.getByRole('button', { name: 'idk where to start 🧭' })
    fireEvent.click(button)
    
    const message = container.querySelector('.support-message')
    expect(message).toBeInTheDocument()
    expect(message?.textContent).toBeTruthy()
  })

  it('shows a support message when "i am sinking in tasks" is clicked', () => {
    const { container } = render(<App />)
    const button = screen.getByRole('button', { name: 'i am sinking in tasks 🌊' })
    fireEvent.click(button)
    
    const message = container.querySelector('.support-message')
    expect(message).toBeInTheDocument()
    expect(message?.textContent).toBeTruthy()
  })
})
