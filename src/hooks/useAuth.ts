import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface UseAuthOptions {
  requireAuth?: boolean;
  requireRole?: string;
  redirectTo?: string;
}

export function useAuth({ 
  requireAuth = false, 
  requireRole, 
  redirectTo = '/auth/signin' 
}: UseAuthOptions = {}) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'loading') return;

    if (requireAuth && !session) {
      router.replace(redirectTo);
      return;
    }

    if (requireRole && session?.user.role !== requireRole) {
      router.replace('/dashboard');
      return;
    }
  }, [session, status, router, requireAuth, requireRole, redirectTo]);

  return {
    session,
    status,
    isLoading: status === 'loading',
    isAuthenticated: !!session,
    user: session?.user,
  };
} 