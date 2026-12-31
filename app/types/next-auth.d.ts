import { type DefaultSession } from 'next-auth';

type AuthLevel = 'cdt' | 'admin' | 'superadmin';

declare module 'next-auth' {
  interface User {
    authLevel: AuthLevel;
  }

  interface Session {
    user: {
      id: string;
      authLevel: AuthLevel;
    } & DefaultSession['user'];
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    authLevel: AuthLevel;
  }
}