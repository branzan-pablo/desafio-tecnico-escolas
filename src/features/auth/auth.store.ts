import { create } from 'zustand';

import { authRepository } from './auth.repository';
import { clearSession, loadSession, saveSession } from './auth.storage';
import type { AuthUser, Credentials } from './auth.types';

// `checking` is the boot state while the persisted session is read; the router
// waits for it to resolve before deciding where to send the user.
type AuthStatus = 'checking' | 'authenticated' | 'unauthenticated';

interface AuthState {
  status: AuthStatus;
  user?: AuthUser;
  bootstrap: () => Promise<void>;
  signIn: (credentials: Credentials) => Promise<void>;
  signOut: () => Promise<void>;
}

const createAuthStore = () =>
  create<AuthState>((set) => ({
    status: 'checking',
    user: undefined,
    bootstrap: async () => {
      const session = await loadSession();
      set(
        session
          ? { status: 'authenticated', user: session.user }
          : { status: 'unauthenticated', user: undefined },
      );
    },
    signIn: async (credentials) => {
      const session = await authRepository.signIn(credentials);
      saveSession(session);
      set({ status: 'authenticated', user: session.user });
    },
    signOut: async () => {
      clearSession();
      set({ status: 'unauthenticated', user: undefined });
    },
  }));

// Pinned to a single instance on globalThis so the session is shared across web
// code-split chunks: the root layout guards routes with it while the login and
// schools screens read and mutate it, and they must all see one store.
const globalRef = globalThis as typeof globalThis & {
  __schoolsAuthStore?: ReturnType<typeof createAuthStore>;
};

export const useAuthStore = globalRef.__schoolsAuthStore ?? createAuthStore();
globalRef.__schoolsAuthStore = useAuthStore;
