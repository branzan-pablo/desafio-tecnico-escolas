// Shifts (turnos) offered by a class, following the routine used across the
// Brazilian public school network.
export const SHIFTS = ['manha', 'tarde', 'noite', 'integral'] as const;

export type Shift = (typeof SHIFTS)[number];

export const SHIFT_LABELS: Record<Shift, string> = {
  manha: 'Manhã',
  tarde: 'Tarde',
  noite: 'Noite',
  integral: 'Integral',
};

// Domain model for a class (turma). Every class belongs to a single school.
export interface SchoolClass {
  id: string;
  schoolId: string;
  name: string;
  shift: Shift;
  schoolYear: number;
}

// Fields the user fills in when creating or editing a class.
export interface SchoolClassInput {
  name: string;
  shift: Shift;
  schoolYear: number;
}
