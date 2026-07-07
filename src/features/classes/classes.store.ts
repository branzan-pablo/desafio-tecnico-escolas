import { create } from 'zustand';

import { classesRepository } from './classes.repository';
import type { SchoolClass, SchoolClassInput } from './classes.types';

type Status = 'idle' | 'loading' | 'error';

interface ClassesState {
  classesBySchool: Record<string, SchoolClass[]>;
  status: Status;
  error?: string;
  loadClasses: (schoolId: string) => Promise<void>;
  createClass: (schoolId: string, input: SchoolClassInput) => Promise<void>;
  updateClass: (schoolId: string, id: string, input: SchoolClassInput) => Promise<void>;
  deleteClass: (schoolId: string, id: string) => Promise<void>;
}

function withBucket(
  state: ClassesState,
  schoolId: string,
  classes: SchoolClass[],
): Pick<ClassesState, 'classesBySchool'> {
  return { classesBySchool: { ...state.classesBySchool, [schoolId]: classes } };
}

// Classes are cached per school. Each action talks to the mock API and then
// mirrors the result into the matching bucket.
export const useClassesStore = create<ClassesState>()((set) => ({
  classesBySchool: {},
  status: 'idle',
  async loadClasses(schoolId) {
    set({ status: 'loading', error: undefined });
    try {
      const classes = await classesRepository.listBySchool(schoolId);
      set((state) => ({ ...withBucket(state, schoolId, classes), status: 'idle' }));
    } catch {
      set({ status: 'error', error: 'Não foi possível carregar as turmas' });
    }
  },
  async createClass(schoolId, input) {
    const created = await classesRepository.create(schoolId, input);
    set((state) =>
      withBucket(state, schoolId, [...(state.classesBySchool[schoolId] ?? []), created]),
    );
  },
  async updateClass(schoolId, id, input) {
    const updated = await classesRepository.update(id, input);
    set((state) =>
      withBucket(
        state,
        schoolId,
        (state.classesBySchool[schoolId] ?? []).map((item) => (item.id === id ? updated : item)),
      ),
    );
  },
  async deleteClass(schoolId, id) {
    await classesRepository.remove(id);
    set((state) =>
      withBucket(
        state,
        schoolId,
        (state.classesBySchool[schoolId] ?? []).filter((item) => item.id !== id),
      ),
    );
  },
}));
