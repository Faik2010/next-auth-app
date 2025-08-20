import { renderHook, act } from '@testing-library/react'
import { useAuth } from './useAuth'
import { mockSession, mockAdminSession } from '@/lib/test-utils'

// Mock next/navigation
const mockReplace = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      replace: mockReplace,
    }
  },
}))

// Mock next-auth/react
const mockUseSession = jest.fn()
jest.mock('next-auth/react', () => ({
  useSession: () => mockUseSession(),
}))

describe('useAuth', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('returns session data when authenticated', () => {
    mockUseSession.mockReturnValue({
      data: mockSession,
      status: 'authenticated',
    })

    const { result } = renderHook(() => useAuth())

    expect(result.current.session).toBe(mockSession)
    expect(result.current.status).toBe('authenticated')
    expect(result.current.isLoading).toBe(false)
    expect(result.current.isAuthenticated).toBe(true)
    expect(result.current.user).toBe(mockSession.user)
  })

  it('returns loading state when status is loading', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'loading',
    })

    const { result } = renderHook(() => useAuth())

    expect(result.current.session).toBe(null)
    expect(result.current.status).toBe('loading')
    expect(result.current.isLoading).toBe(true)
    expect(result.current.isAuthenticated).toBe(false)
    expect(result.current.user).toBe(undefined)
  })

  it('returns unauthenticated state when not authenticated', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated',
    })

    const { result } = renderHook(() => useAuth())

    expect(result.current.session).toBe(null)
    expect(result.current.status).toBe('unauthenticated')
    expect(result.current.isLoading).toBe(false)
    expect(result.current.isAuthenticated).toBe(false)
    expect(result.current.user).toBe(undefined)
  })

  it('redirects to signin when requireAuth is true and not authenticated', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated',
    })

    renderHook(() => useAuth({ requireAuth: true }))

    expect(mockReplace).toHaveBeenCalledWith('/auth/signin')
  })

  it('does not redirect when requireAuth is true and authenticated', () => {
    mockUseSession.mockReturnValue({
      data: mockSession,
      status: 'authenticated',
    })

    renderHook(() => useAuth({ requireAuth: true }))

    expect(mockReplace).not.toHaveBeenCalled()
  })

  it('redirects to dashboard when requireRole is admin but user is not admin', () => {
    mockUseSession.mockReturnValue({
      data: mockSession, // user role
      status: 'authenticated',
    })

    renderHook(() => useAuth({ requireRole: 'admin' }))

    expect(mockReplace).toHaveBeenCalledWith('/dashboard')
  })

  it('does not redirect when requireRole is admin and user is admin', () => {
    mockUseSession.mockReturnValue({
      data: mockAdminSession, // admin role
      status: 'authenticated',
    })

    renderHook(() => useAuth({ requireRole: 'admin' }))

    expect(mockReplace).not.toHaveBeenCalled()
  })

  it('uses custom redirectTo when provided', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated',
    })

    renderHook(() => useAuth({ requireAuth: true, redirectTo: '/custom-signin' }))

    expect(mockReplace).toHaveBeenCalledWith('/custom-signin')
  })

  it('handles loading state correctly', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'loading',
    })

    const { result } = renderHook(() => useAuth({ requireAuth: true }))

    expect(result.current.isLoading).toBe(true)
    expect(mockReplace).not.toHaveBeenCalled()
  })

  it('combines requireAuth and requireRole correctly', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated',
    })

    renderHook(() => useAuth({ requireAuth: true, requireRole: 'admin' }))

    expect(mockReplace).toHaveBeenCalledWith('/auth/signin')
  })
}) 