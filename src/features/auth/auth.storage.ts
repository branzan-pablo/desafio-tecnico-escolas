import AsyncStorage from '@react-native-async-storage/async-storage';

import { sessionDtoSchema } from './auth.schema';
import type { Session } from './auth.types';

const STORAGE_KEY = 'auth-session:v1';

// Loads the persisted session so the user stays logged in across app restarts.
// Returns undefined when there is no session or the stored value is invalid.
export async function loadSession(): Promise<Session | undefined> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    const parsed = sessionDtoSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : undefined;
  } catch {
    return undefined;
  }
}

// Persists the current session. Fire and forget: storage must never block sign-in.
export function saveSession(session: Session): void {
  void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

// Clears the stored session on sign-out.
export function clearSession(): void {
  void AsyncStorage.removeItem(STORAGE_KEY);
}
