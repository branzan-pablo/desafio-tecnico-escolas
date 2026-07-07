import AsyncStorage from '@react-native-async-storage/async-storage';

import type { DatabaseSnapshot } from './db';

const STORAGE_KEY = 'mock-db:v1';

// Loads the persisted mock data so the backend survives app restarts. Returns
// undefined on the first run or when the stored value cannot be read.
export async function loadSnapshot(): Promise<DatabaseSnapshot | undefined> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as DatabaseSnapshot) : undefined;
  } catch {
    return undefined;
  }
}

// Persists the current mock data. Fire and forget: saving must never block a
// mock response.
export function saveSnapshot(snapshot: DatabaseSnapshot): void {
  void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
}
