import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
  },

  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const authLevel = auth?.user?.authLevel;

      const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');

      // Dashboard access
      if (isOnDashboard) {
        if (!isLoggedIn) return false;

        // Superadmin-only routes
        if (nextUrl.pathname.startsWith('/dashboard/superadmin')) {
          return authLevel === 'superadmin';
        }

        // Admin and superadmin routes
        if (nextUrl.pathname.startsWith('/dashboard/admin')) {
          return authLevel === 'admin' || authLevel === 'superadmin';
        }

        return true;
      }

      // Redirect logged-in users away from login
      if (isLoggedIn) {
        return Response.redirect(new URL('/dashboard', nextUrl));
      }

      return true;
    },
  },

  providers: [],
} satisfies NextAuthConfig;