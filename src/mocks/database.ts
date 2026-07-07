import { createDatabase, type Database } from './db';
import { loadSnapshot, saveSnapshot } from './persistence';

let database: Database | undefined;

// Restores the persisted data (or seeds a fresh database on first run) and wires
// every mutation to persist the new state. Runs once, before the server starts.
export async function initDatabase(): Promise<void> {
  const snapshot = await loadSnapshot();
  database = createDatabase(snapshot, () => {
    if (database) {
      saveSnapshot(database.snapshot());
    }
  });
}

export function getDatabase(): Database {
  if (!database) {
    throw new Error('Mock database used before initDatabase was called');
  }
  return database;
}
