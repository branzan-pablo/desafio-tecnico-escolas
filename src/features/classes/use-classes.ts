import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { useClassesStore } from './classes.store';
import type { SchoolClass, SchoolClassInput } from './classes.types';

const EMPTY: SchoolClass[] = [];

// Loads and exposes the classes for a single school, with the schoolId already
// bound into the mutation helpers so screens only pass the form values.
export function useClasses(schoolId: string) {
  const { classes, status, error, createClass, updateClass, deleteClass } = useClassesStore(
    useShallow((state) => ({
      classes: state.classesBySchool[schoolId] ?? EMPTY,
      status: state.status,
      error: state.error,
      createClass: state.createClass,
      updateClass: state.updateClass,
      deleteClass: state.deleteClass,
    })),
  );
  const loadClasses = useClassesStore((state) => state.loadClasses);

  useFocusEffect(
    useCallback(() => {
      void loadClasses(schoolId);
    }, [loadClasses, schoolId]),
  );

  return {
    classes,
    status,
    error,
    reload: () => loadClasses(schoolId),
    createClass: (input: SchoolClassInput) => createClass(schoolId, input),
    updateClass: (id: string, input: SchoolClassInput) => updateClass(schoolId, id, input),
    deleteClass: (id: string) => deleteClass(schoolId, id),
  };
}
