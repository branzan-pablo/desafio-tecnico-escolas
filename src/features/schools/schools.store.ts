import { create } from 'zustand';

import { schoolsRepository } from './schools.repository';
import type { School, SchoolInput } from './schools.types';

type Status = 'idle' | 'loading' | 'error';

interface SchoolsState {
  schools: School[];
  status: Status;
  error?: string;
  loadSchools: () => Promise<void>;
  createSchool: (input: SchoolInput) => Promise<void>;
  updateSchool: (id: string, input: SchoolInput) => Promise<void>;
  deleteSchool: (id: string) => Promise<void>;
}

// Client-side cache for schools. The durable source of truth is the mock API, so
// this store mirrors it and exposes the actions the screens call.
export const useSchoolsStore = create<SchoolsState>()((set, get) => ({
  schools: [],
  status: 'idle',
  async loadSchools() {
    set({ status: 'loading', error: undefined });
    try {
      const schools = await schoolsRepository.list();
      set({ schools, status: 'idle' });
    } catch {
      set({ status: 'error', error: 'Não foi possível carregar as escolas' });
    }
  },
  async createSchool(input) {
    const created = await schoolsRepository.create(input);
    set({ schools: [...get().schools, created] });
  },
  async updateSchool(id, input) {
    const updated = await schoolsRepository.update(id, input);
    set({ schools: get().schools.map((school) => (school.id === id ? updated : school)) });
  },
  async deleteSchool(id) {
    await schoolsRepository.remove(id);
    set({ schools: get().schools.filter((school) => school.id !== id) });
  },
}));
