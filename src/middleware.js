import { NextResponse } from 'next/server';

export async function middleware(request) {
  // Get the pathname from the URL
  const path = request.nextUrl.pathname;
  
  // Define route patterns
  const publicRoutes = ['/', '/signin', '/signup', '/creator-signup',];
  const creatorRoutes = ['/bookings-schedule', '/creator-support', '/creator-profile'];
  const userRoutes = ['/user-bookings', '/user-profile', '/user-support'];
  const adminRoutes = ['/admin-dashboard-contactQueries', '/admin-dashboard-creators', '/admin-dashboard-faqs', '/admin-dashboard-overview', '/admin-dashboard-users'];
  const sharedProtectedRoutes = ['/profile', '/settings', '/notifications'];

  // Check if current path matches any protected route pattern
  const isCreatorRoute = creatorRoutes.some(route => path.startsWith(route));
  const isAdminRoute = adminRoutes.some(route => path.startsWith(route));
  const isUserRoute = userRoutes.some(route => path.startsWith(route));
  const isSharedProtectedRoute = sharedProtectedRoutes.some(route => path.startsWith(route));
  const isPublicRoute = publicRoutes.some(route => path === route);
  const isAuthRoute = ['/signin', '/signup', '/creator-signup','/admin-login', '/jointalent'].includes(path);

  // Check for auth token in cookies
  const authCookie = request.cookies.get('callify-auth-storage');
  let isAuthenticated = false;
  let userRole = null;

  // Parse the auth cookie if it exists
  if (authCookie?.value) {
    try {
      const parsedValue = JSON.parse(decodeURIComponent(authCookie.value));
      isAuthenticated = !!parsedValue.state?.isAuthenticated;
      userRole = parsedValue.state?.userType;

    } catch (error) {
      console.error('Error parsing auth cookie:', error);
    }
  }

  // Redirect logic

  // 1. If trying to access protected route without auth
  if ((isCreatorRoute || isUserRoute) && !isAuthenticated) {
    return NextResponse.redirect(new URL('/signin', request.url));
  }

  // 2. If trying to access creator-only route as a regular user oradmin
  if (isCreatorRoute && isAuthenticated && userRole !== 'creator') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // 3. If trying to access user-only route as a creator
  if (isUserRoute && isAuthenticated && userRole !== 'user') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // 4. If already authenticated trying to access auth pages
  if (isAuthRoute && isAuthenticated) {
    const dashboardPath = userRole === 'admin' ? '/admin-dashboard-overview' : '/';
    return NextResponse.redirect(new URL(dashboardPath, request.url));
  }

  return NextResponse.next();
}

// Configure which routes use this middleware
export const config = {
  matcher: [
    // Public routes
    '/admin-login',
    '/',
    '/signin',
    '/signup',
    '/creator-signup',
    '/jointalent',
    '/explore-creator/:path*',

    // User routes
    '/user-support',
    '/user-bookings',
    // '/user-profile',

    // Creator routes
    '/bookings-schedule',
    '/creator-profile',
    '/creator-support',

    // admin Routes
    '/admin-dashboard-contactQueries',
    '/admin-dashboard-creators',
    '/admin-dashboard-faqs',
    '/admin-dashboard-users',
    '/admin-dashboard-overview',

    // Shared protected routes
    '/profile/:path*',
    '/settings/:path*',
    '/notifications/:path*',
  ],
};