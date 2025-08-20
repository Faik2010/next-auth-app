import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Dashboard from './page'
import { mockSession, mockAdminSession } from '@/lib/test-utils'

// Mock next-auth/react
const mockSignOut = jest.fn()
jest.mock('next-auth/react', () => ({
  ...jest.requireActual('next-auth/react'),
  signOut: () => mockSignOut(),
}))

// Mock the useAuth hook
const mockUseAuth = jest.fn()
jest.mock('@/hooks/useAuth', () => ({
  useAuth: () => mockUseAuth(),
}))

// Mock config
jest.mock('@/lib/config', () => ({
  AUTH0_LOGOUT_URL: 'https://test.auth0.com/logout',
}))

describe('Dashboard', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders loading state when isLoading is true', () => {
    mockUseAuth.mockReturnValue({
      session: null,
      isLoading: true,
    })

    render(<Dashboard />)
    
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  it('renders nothing when session is null', () => {
    mockUseAuth.mockReturnValue({
      session: null,
      isLoading: false,
    })

    const { container } = render(<Dashboard />)
    
    expect(container.firstChild).toBeNull()
  })

  it('renders dashboard content when authenticated', () => {
    mockUseAuth.mockReturnValue({
      session: mockSession,
      isLoading: false,
    })

    render(<Dashboard />)
    
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText(/Welcome back, Test/)).toBeInTheDocument()
    expect(screen.getByText('Account Information')).toBeInTheDocument()
    expect(screen.getByText('Quick Actions')).toBeInTheDocument()
  })

  it('displays user information correctly', () => {
    mockUseAuth.mockReturnValue({
      session: mockSession,
      isLoading: false,
    })

    render(<Dashboard />)
    
    expect(screen.getByText('Test User')).toBeInTheDocument()
    expect(screen.getByText('test@example.com')).toBeInTheDocument()
    expect(screen.getByText('user')).toBeInTheDocument()
  })

  it('shows admin panel link for admin users', () => {
    mockUseAuth.mockReturnValue({
      session: mockAdminSession,
      isLoading: false,
    })

    render(<Dashboard />)
    
    const adminLink = screen.getByText('Admin Panel')
    expect(adminLink).toBeInTheDocument()
    expect(adminLink.closest('a')).toHaveAttribute('href', '/admin')
  })

  it('does not show admin panel link for regular users', () => {
    mockUseAuth.mockReturnValue({
      session: mockSession,
      isLoading: false,
    })

    render(<Dashboard />)
    
    expect(screen.queryByText('Admin Panel')).not.toBeInTheDocument()
  })

  it('displays stats cards', () => {
    mockUseAuth.mockReturnValue({
      session: mockSession,
      isLoading: false,
    })

    render(<Dashboard />)
    
    expect(screen.getByText('Total Logins')).toBeInTheDocument()
    expect(screen.getByText('Active Sessions')).toBeInTheDocument()
    expect(screen.getByText('Last Login')).toBeInTheDocument()
    expect(screen.getByText('1,234')).toBeInTheDocument()
    expect(screen.getByText('567')).toBeInTheDocument()
    expect(screen.getByText('2 min ago')).toBeInTheDocument()
  })

  it('handles sign out button click', async () => {
    mockUseAuth.mockReturnValue({
      session: mockSession,
      isLoading: false,
    })

    // Mock window.location
    const originalLocation = window.location
    delete window.location
    window.location = { href: '' } as any

    render(<Dashboard />)
    
    const signOutButton = screen.getByText('Sign Out')
    await userEvent.click(signOutButton)
    
    expect(mockSignOut).toHaveBeenCalledWith({ redirect: false })
    
    // Restore window.location
    window.location = originalLocation
  })

  it('displays quick actions for regular users', () => {
    mockUseAuth.mockReturnValue({
      session: mockSession,
      isLoading: false,
    })

    render(<Dashboard />)
    
    expect(screen.getByText('View Analytics')).toBeInTheDocument()
    expect(screen.getByText('Settings')).toBeInTheDocument()
  })

  it('has correct navigation structure', () => {
    mockUseAuth.mockReturnValue({
      session: mockSession,
      isLoading: false,
    })

    render(<Dashboard />)
    
    const nav = screen.getByText('Dashboard').closest('nav')
    expect(nav).toHaveClass('bg-white/80', 'backdrop-blur-md', 'border-b', 'border-gray-200')
  })

  it('has correct main content structure', () => {
    mockUseAuth.mockReturnValue({
      session: mockSession,
      isLoading: false,
    })

    render(<Dashboard />)
    
    const main = screen.getByText(/Welcome back/).closest('main')
    expect(main).toHaveClass('max-w-7xl', 'mx-auto', 'py-8', 'px-4')
  })

  it('displays user avatar in navigation', () => {
    mockUseAuth.mockReturnValue({
      session: mockSession,
      isLoading: false,
    })

    render(<Dashboard />)
    
    const avatar = screen.getByAltText('Test User')
    expect(avatar).toBeInTheDocument()
    expect(avatar).toHaveAttribute('src', 'https://example.com/avatar.jpg')
  })
}) 