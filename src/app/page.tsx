'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const REDIRECT_DELAY = 100;

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'loading') return;
    
    const targetPath = session ? '/dashboard' : '/auth/signin';
    
    setTimeout(() => {
      router.replace(targetPath);
    }, REDIRECT_DELAY);
  }, [session, status, router]);

  if (status === 'loading') {
    return <LoadingSpinner className="min-h-screen" />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">NextAuth.js with Auth0</h1>
        <p className="text-gray-600">Redirecting...</p>
      </div>
    </div>
  );
}
