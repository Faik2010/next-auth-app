import { render, screen } from '@testing-library/react'
import LoadingSpinner from './LoadingSpinner'

describe('LoadingSpinner', () => {
  it('renders with default props', () => {
    render(<LoadingSpinner />)
    
    const container = screen.getByText('Loading...').closest('div')
    const text = screen.getByText('Loading...')
    
    expect(container).toBeInTheDocument()
    expect(text).toBeInTheDocument()
  })

  it('renders with custom text', () => {
    render(<LoadingSpinner text="Custom loading text" />)
    
    const text = screen.getByText('Custom loading text')
    expect(text).toBeInTheDocument()
  })

  it('renders without text when text prop is empty', () => {
    render(<LoadingSpinner text="" />)
    
    const text = screen.queryByText('Loading...')
    expect(text).not.toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<LoadingSpinner className="custom-class" />)
    
    const container = screen.getByText('Loading...').closest('div')?.parentElement
    expect(container).toHaveClass('custom-class')
  })

  it('renders with different sizes', () => {
    const { rerender } = render(<LoadingSpinner size="sm" />)
    
    let spinner = screen.getByText('Loading...').closest('div')?.querySelector('.animate-spin')
    expect(spinner).toHaveClass('h-4', 'w-4')
    
    rerender(<LoadingSpinner size="md" />)
    spinner = screen.getByText('Loading...').closest('div')?.querySelector('.animate-spin')
    expect(spinner).toHaveClass('h-8', 'w-8')
    
    rerender(<LoadingSpinner size="lg" />)
    spinner = screen.getByText('Loading...').closest('div')?.querySelector('.animate-spin')
    expect(spinner).toHaveClass('h-12', 'w-12')
  })

  it('has correct structure', () => {
    render(<LoadingSpinner />)
    
    const container = screen.getByText('Loading...').closest('div')?.parentElement
    const spinner = screen.getByText('Loading...').closest('div')?.querySelector('.animate-spin')
    const text = screen.getByText('Loading...').closest('div')?.querySelector('p')
    
    expect(container).toHaveClass('flex', 'items-center', 'justify-center')
    expect(spinner).toHaveClass('animate-spin', 'rounded-full', 'border-b-2', 'border-blue-600')
    expect(text).toHaveClass('mt-4', 'text-gray-600')
  })
}) 