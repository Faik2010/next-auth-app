import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

const PROTECTED_ROUTES = ['/dashboard', '/admin'];
const AUTH_ROUTES = ['/auth'];

const isProtectedRoute = (pathname: string): boolean => {
  return PROTECTED_ROUTES.some(route => pathname.startsWith(route));
};

const isAuthRoute = (pathname: string): boolean => {
  return AUTH_ROUTES.some(route => pathname.startsWith(route));
};

const isAdminRoute = (pathname: string): boolean => {
  return pathname.startsWith('/admin');
};

export default withAuth(
  function middleware(req) {
    const { token } = req.nextauth;
    const { pathname } = req.nextUrl;
    const isAuthenticated = !!token;

    // Redirect authenticated users away from auth pages
    if (isAuthRoute(pathname) && isAuthenticated) {
      return NextResponse.redirect(new URL('/dashboard', req.url));
    }

    // Redirect unauthenticated users to signin
    if (isProtectedRoute(pathname) && !isAuthenticated) {
      return NextResponse.redirect(new URL('/auth/signin', req.url));
    }

    // Check admin access
    if (isAdminRoute(pathname) && token?.role !== 'admin') {
      return NextResponse.redirect(new URL('/dashboard', req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;
        
        // Always allow access to auth pages
        if (isAuthRoute(pathname)) {
          return true;
        }
        
        // Require authentication for protected routes
        return !!token;
      },
    },
  }
);

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/admin/:path*',
    '/auth/:path*',
  ],
}; 