import { render, screen } from '@testing-library/react'
import UserInfo from './UserInfo'
import { mockSession, mockAdminSession } from '@/lib/test-utils'

describe('UserInfo', () => {
  it('renders default variant with all user information', () => {
    render(<UserInfo user={mockSession.user} />)
    
    expect(screen.getByText('User Information')).toBeInTheDocument()
    expect(screen.getByText('Test User')).toBeInTheDocument()
    expect(screen.getByText('test@example.com')).toBeInTheDocument()
    expect(screen.getByText('user')).toBeInTheDocument()
    expect(screen.getByText('test-user-id')).toBeInTheDocument()
  })

  it('renders compact variant', () => {
    render(<UserInfo user={mockSession.user} variant="compact" />)
    
    expect(screen.queryByText('User Information')).not.toBeInTheDocument()
    expect(screen.getByText('Test User')).toBeInTheDocument()
    expect(screen.getByText('test@example.com')).toBeInTheDocument()
    expect(screen.getByAltText('Test User')).toBeInTheDocument()
  })

  it('hides role when showRole is false', () => {
    render(<UserInfo user={mockSession.user} showRole={false} />)
    
    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.queryByText('Role')).not.toBeInTheDocument()
    expect(screen.getByText('User ID')).toBeInTheDocument()
  })

  it('shows role when showRole is true', () => {
    render(<UserInfo user={mockSession.user} showRole={true} />)
    
    expect(screen.getByText('Role')).toBeInTheDocument()
    expect(screen.getByText('user')).toBeInTheDocument()
  })

  it('renders admin user information correctly', () => {
    render(<UserInfo user={mockAdminSession.user} />)
    
    expect(screen.getByText('Admin User')).toBeInTheDocument()
    expect(screen.getByText('admin@example.com')).toBeInTheDocument()
    expect(screen.getByText('admin')).toBeInTheDocument()
    expect(screen.getByText('test-admin-id')).toBeInTheDocument()
  })

  it('uses default avatar when image is not provided', () => {
    const userWithoutImage = { ...mockSession.user, image: null }
    render(<UserInfo user={userWithoutImage} variant="compact" />)
    
    const avatar = screen.getByAltText('Test User')
    expect(avatar).toHaveAttribute('src', '/default-avatar.png')
  })

  it('uses provided image when available', () => {
    render(<UserInfo user={mockSession.user} variant="compact" />)
    
    const avatar = screen.getByAltText('Test User')
    expect(avatar).toHaveAttribute('src', 'https://example.com/avatar.jpg')
  })

  it('handles missing user name gracefully', () => {
    const userWithoutName = { ...mockSession.user, name: null }
    render(<UserInfo user={userWithoutName} variant="compact" />)
    
    const avatar = screen.getByAltText('User')
    expect(avatar).toBeInTheDocument()
  })

  it('has correct structure for default variant', () => {
    render(<UserInfo user={mockSession.user} />)
    
    const container = screen.getByText('User Information').closest('div')
    expect(container).toHaveClass('bg-gray-50', 'rounded-lg', 'p-4')
    
    const grid = container?.querySelector('dl')
    expect(grid).toHaveClass('grid', 'grid-cols-1', 'gap-x-4', 'gap-y-6', 'sm:grid-cols-2')
  })

  it('has correct structure for compact variant', () => {
    render(<UserInfo user={mockSession.user} variant="compact" />)
    
    const container = screen.getByText('Test User').closest('div')?.parentElement
    expect(container).toHaveClass('flex', 'items-center', 'space-x-3')
    
    const avatar = container?.querySelector('img')
    expect(avatar).toHaveClass('h-8', 'w-8', 'rounded-full')
  })
}) 