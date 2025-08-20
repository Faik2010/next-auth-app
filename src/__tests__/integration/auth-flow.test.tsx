import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { render as customRender } from '@/lib/test-utils'
import SignIn from '@/app/auth/signin/page'
import Dashboard from '@/app/dashboard/page'
import { mockSession, mockAdminSession } from '@/lib/test-utils'

// Mock next-auth/react
const mockSignIn = jest.fn()
const mockSignOut = jest.fn()
jest.mock('next-auth/react', () => ({
  ...jest.requireActual('next-auth/react'),
  signIn: () => mockSignIn(),
  signOut: () => mockSignOut(),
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

// Mock config
jest.mock('@/lib/config', () => ({
  AUTH0_LOGOUT_URL: 'https://test.auth0.com/logout',
}))

describe('Authentication Flow Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Sign In Flow', () => {
    it('should handle complete sign in flow', async () => {
      // Start with unauthenticated state
      const { rerender } = render(<SignIn />)
      
      // Should show sign in form
      expect(screen.getByText('Welcome Back')).toBeInTheDocument()
      expect(screen.getByText('Sign in with Auth0')).toBeInTheDocument()
      
      // Click sign in button
      const signInButton = screen.getByText('Sign in with Auth0')
      await userEvent.click(signInButton)
      
      // Should call signIn
      expect(mockSignIn).toHaveBeenCalledWith('auth0', {
        callbackUrl: '/dashboard',
        redirect: true,
      })
      
      // Simulate successful authentication
      mockSignIn.mockResolvedValue({ ok: true })
      
      // Re-render with authenticated state
      rerender(<SignIn />)
      
      // Should show success state
      await waitFor(() => {
        expect(screen.getByText('Authentication Successful!')).toBeInTheDocument()
      })
    })

    it('should handle authentication error', async () => {
      render(<SignIn />)
      
      // Mock signIn to throw error
      mockSignIn.mockRejectedValue(new Error('Auth failed'))
      
      const signInButton = screen.getByText('Sign in with Auth0')
      await userEvent.click(signInButton)
      
      // Should show error message
      await waitFor(() => {
        expect(screen.getByText('An error occurred during authentication. Please try again.')).toBeInTheDocument()
      })
    })
  })

  describe('Dashboard Access Control', () => {
    it('should allow authenticated users to access dashboard', () => {
      customRender(<Dashboard />, { session: mockSession })
      
      expect(screen.getByText('Dashboard')).toBeInTheDocument()
      expect(screen.getByText(/Welcome back, Test/)).toBeInTheDocument()
      expect(screen.getByText('Account Information')).toBeInTheDocument()
    })

    it('should show admin panel for admin users', () => {
      customRender(<Dashboard />, { session: mockAdminSession })
      
      expect(screen.getByText('Admin Panel')).toBeInTheDocument()
      expect(screen.getByText('admin')).toBeInTheDocument()
    })

    it('should not show admin panel for regular users', () => {
      customRender(<Dashboard />, { session: mockSession })
      
      expect(screen.queryByText('Admin Panel')).not.toBeInTheDocument()
      expect(screen.getByText('user')).toBeInTheDocument()
    })

    it('should display user information correctly', () => {
      customRender(<Dashboard />, { session: mockSession })
      
      expect(screen.getByText('Test User')).toBeInTheDocument()
      expect(screen.getByText('test@example.com')).toBeInTheDocument()
      expect(screen.getByText('test-user-id')).toBeInTheDocument()
    })
  })

  describe('Sign Out Flow', () => {
    it('should handle sign out from dashboard', async () => {
      // Mock window.location
      const originalLocation = window.location
      delete window.location
      window.location = { href: '' } as any

      customRender(<Dashboard />, { session: mockSession })
      
      const signOutButton = screen.getByText('Sign Out')
      await userEvent.click(signOutButton)
      
      expect(mockSignOut).toHaveBeenCalledWith({ redirect: false })
      
      // Restore window.location
      window.location = originalLocation
    })
  })

  describe('Loading States', () => {
    it('should show loading state during authentication check', () => {
      customRender(<Dashboard />, { session: null })
      
      expect(screen.getByText('Loading...')).toBeInTheDocument()
    })

    it('should show loading state during sign in', async () => {
      render(<SignIn />)
      
      const signInButton = screen.getByText('Sign in with Auth0')
      await userEvent.click(signInButton)
      
      expect(screen.getByText('Signing in with Auth0...')).toBeInTheDocument()
    })
  })

  describe('Error Handling', () => {
    it('should handle missing user data gracefully', () => {
      const incompleteSession = {
        ...mockSession,
        user: {
          ...mockSession.user,
          name: null,
          email: null,
        },
      }
      
      customRender(<Dashboard />, { session: incompleteSession })
      
      // Should still render without crashing
      expect(screen.getByText('Dashboard')).toBeInTheDocument()
    })

    it('should handle authentication errors gracefully', async () => {
      render(<SignIn />)
      
      mockSignIn.mockRejectedValue(new Error('Network error'))
      
      const signInButton = screen.getByText('Sign in with Auth0')
      await userEvent.click(signInButton)
      
      await waitFor(() => {
        expect(screen.getByText('An error occurred during authentication. Please try again.')).toBeInTheDocument()
      })
    })
  })

  describe('UI Consistency', () => {
    it('should maintain consistent styling across components', () => {
      customRender(<Dashboard />, { session: mockSession })
      
      // Check for consistent gradient styling
      const nav = screen.getByText('Dashboard').closest('nav')
      expect(nav).toHaveClass('bg-white/80', 'backdrop-blur-md')
      
      // Check for consistent button styling
      const signOutButton = screen.getByText('Sign Out')
      expect(signOutButton).toHaveClass('bg-gradient-to-r', 'from-red-500', 'to-red-600')
    })

    it('should display user avatar consistently', () => {
      customRender(<Dashboard />, { session: mockSession })
      
      const avatar = screen.getByAltText('Test User')
      expect(avatar).toHaveAttribute('src', 'https://example.com/avatar.jpg')
      expect(avatar).toHaveClass('h-8', 'w-8', 'rounded-full')
    })
  })
}) 