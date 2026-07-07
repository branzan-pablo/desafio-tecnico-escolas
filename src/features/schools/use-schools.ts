import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { useSchoolsStore } from './schools.store';

// Loads schools whenever the screen gains focus, so the list and each school's
// class count stay fresh after returning from a detail screen.
export function useSchools() {
  const { schools, status, error, createSchool, updateSchool, deleteSchool } = useSchoolsStore(
    useShallow((state) => ({
      schools: state.schools,
      status: state.status,
      error: state.error,
      createSchool: state.createSchool,
      updateSchool: state.updateSchool,
      deleteSchool: state.deleteSchool,
    })),
  );
  const loadSchools = useSchoolsStore((state) => state.loadSchools);

  useFocusEffect(
    useCallback(() => {
      void loadSchools();
    }, [loadSchools]),
  );

  return { schools, status, error, reload: loadSchools, createSchool, updateSchool, deleteSchool };
}
