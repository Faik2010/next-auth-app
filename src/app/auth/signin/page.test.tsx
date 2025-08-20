import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SignIn from './page'
import { mockSession } from '@/lib/test-utils'

// Mock next-auth/react
const mockSignIn = jest.fn()
const mockUseSession = jest.fn()
jest.mock('next-auth/react', () => ({
  ...jest.requireActual('next-auth/react'),
  signIn: () => mockSignIn(),
  useSession: () => mockUseSession(),
}))

// Mock next/navigation
const mockReplace = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      replace: mockReplace,
    }
  },
}))

describe('SignIn', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders loading state when status is loading', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'loading',
    })

    render(<SignIn />)
    
    expect(screen.getByText('Checking authentication...')).toBeInTheDocument()
  })

  it('renders success state when authenticated', () => {
    mockUseSession.mockReturnValue({
      data: mockSession,
      status: 'authenticated',
    })

    render(<SignIn />)
    
    expect(screen.getByText('Authentication Successful!')).toBeInTheDocument()
    expect(screen.getByText('Redirecting to dashboard...')).toBeInTheDocument()
  })

  it('renders sign in form when not authenticated', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated',
    })

    render(<SignIn />)
    
    expect(screen.getByText('Welcome Back')).toBeInTheDocument()
    expect(screen.getByText('Sign in to access your dashboard')).toBeInTheDocument()
    expect(screen.getByText('Sign in with Auth0')).toBeInTheDocument()
  })

  it('displays error message when error state is set', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated',
    })

    render(<SignIn />)
    
    // Simulate error state
    const signInButton = screen.getByText('Sign in with Auth0')
    userEvent.click(signInButton)
    
    // Error should be displayed after click
    expect(screen.getByText('An error occurred during authentication. Please try again.')).toBeInTheDocument()
  })

  it('handles sign in button click', async () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated',
    })

    render(<SignIn />)
    
    const signInButton = screen.getByText('Sign in with Auth0')
    await userEvent.click(signInButton)
    
    expect(mockSignIn).toHaveBeenCalledWith('auth0', {
      callbackUrl: '/dashboard',
      redirect: true,
    })
  })

  it('shows loading state on button when signing in', async () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated',
    })

    render(<SignIn />)
    
    const signInButton = screen.getByText('Sign in with Auth0')
    await userEvent.click(signInButton)
    
    // Button should show loading state
    expect(screen.getByText('Signing in with Auth0...')).toBeInTheDocument()
  })

  it('displays features list', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated',
    })

    render(<SignIn />)
    
    expect(screen.getByText('Secure authentication')).toBeInTheDocument()
    expect(screen.getByText('Role-based access')).toBeInTheDocument()
    expect(screen.getByText('Modern dashboard')).toBeInTheDocument()
  })

  it('has correct form structure', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated',
    })

    render(<SignIn />)
    
    const form = screen.getByText('Sign in with Auth0').closest('div')
    expect(form).toHaveClass('bg-white/80', 'backdrop-blur-md', 'rounded-2xl', 'shadow-xl')
  })

  it('has correct button styling', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated',
    })

    render(<SignIn />)
    
    const button = screen.getByText('Sign in with Auth0')
    expect(button).toHaveClass('bg-gradient-to-r', 'from-blue-600', 'to-purple-600')
  })

  it('displays footer text', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated',
    })

    render(<SignIn />)
    
    expect(screen.getByText('Powered by NextAuth.js & Auth0')).toBeInTheDocument()
  })

  it('has correct background styling', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated',
    })

    render(<SignIn />)
    
    const container = screen.getByText('Welcome Back').closest('div')
    expect(container?.parentElement).toHaveClass('bg-gradient-to-br', 'from-blue-50', 'via-purple-50', 'to-pink-50')
  })

  it('redirects to dashboard when authenticated', async () => {
    mockUseSession.mockReturnValue({
      data: mockSession,
      status: 'authenticated',
    })

    render(<SignIn />)
    
    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith('/dashboard')
    }, { timeout: 200 })
  })

  it('handles authentication error gracefully', async () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated',
    })

    mockSignIn.mockRejectedValue(new Error('Auth error'))

    render(<SignIn />)
    
    const signInButton = screen.getByText('Sign in with Auth0')
    await userEvent.click(signInButton)
    
    await waitFor(() => {
      expect(screen.getByText('An error occurred during authentication. Please try again.')).toBeInTheDocument()
    })
  })
}) 