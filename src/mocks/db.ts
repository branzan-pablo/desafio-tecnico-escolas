import type { Shift } from '@/features/classes/classes.types';

// Raw records kept by the mock API. They mirror the persisted shape of each
// entity, without any derived field (classesCount is computed on read).
export interface SchoolRecord {
  id: string;
  name: string;
  address: string;
}

export interface ClassRecord {
  id: string;
  schoolId: string;
  name: string;
  shift: Shift;
  schoolYear: number;
}

export interface DatabaseSnapshot {
  schools: SchoolRecord[];
  classes: ClassRecord[];
}

export interface Database {
  listSchools(): SchoolRecord[];
  findSchool(id: string): SchoolRecord | undefined;
  createSchool(input: Omit<SchoolRecord, 'id'>): SchoolRecord;
  updateSchool(id: string, input: Omit<SchoolRecord, 'id'>): SchoolRecord | undefined;
  deleteSchool(id: string): boolean;
  countClasses(schoolId: string): number;
  listClasses(): ClassRecord[];
  listClassesBySchool(schoolId: string): ClassRecord[];
  findClass(id: string): ClassRecord | undefined;
  createClass(input: Omit<ClassRecord, 'id'>): ClassRecord;
  updateClass(id: string, input: Omit<ClassRecord, 'id' | 'schoolId'>): ClassRecord | undefined;
  deleteClass(id: string): boolean;
  snapshot(): DatabaseSnapshot;
}

function seedSchools(): SchoolRecord[] {
  return [
    { id: 's1', name: 'EMEF Anísio Teixeira', address: 'Rua das Acácias, 120, Centro' },
    { id: 's2', name: 'EMEF Paulo Freire', address: 'Avenida Brasil, 1500, Jardim América' },
    { id: 's3', name: 'EEEF Cecília Meireles', address: 'Rua Quinze de Novembro, 45, Vila Nova' },
  ];
}

function seedClasses(): ClassRecord[] {
  return [
    { id: 'c1', schoolId: 's1', name: '1º Ano A', shift: 'manha', schoolYear: 2026 },
    { id: 'c2', schoolId: 's1', name: '5º Ano B', shift: 'tarde', schoolYear: 2026 },
    { id: 'c3', schoolId: 's2', name: '3º Ano Único', shift: 'integral', schoolYear: 2026 },
  ];
}

// Highest numeric suffix used by a set of ids, so generated ids continue past a
// restored snapshot instead of colliding with it.
function highestSuffix(records: { id: string }[]): number {
  return records.reduce((max, record) => {
    const value = Number.parseInt(record.id.replace(/\D/g, ''), 10);
    return Number.isNaN(value) ? max : Math.max(max, value);
  }, 0);
}

// Factory that builds an isolated database instance. Passing a snapshot restores
// previous data; passing onChange lets a caller persist every mutation. Tests can
// create their own instance so their mutations never leak into the runtime store.
export function createDatabase(initial?: DatabaseSnapshot, onChange?: () => void): Database {
  const schools: SchoolRecord[] = initial
    ? initial.schools.map((item) => ({ ...item }))
    : seedSchools();
  const classes: ClassRecord[] = initial
    ? initial.classes.map((item) => ({ ...item }))
    : seedClasses();

  let schoolSequence = highestSuffix(schools);
  let classSequence = highestSuffix(classes);

  const notify = () => onChange?.();

  return {
    listSchools() {
      return schools;
    },
    findSchool(id) {
      return schools.find((school) => school.id === id);
    },
    createSchool(input) {
      schoolSequence += 1;
      const school: SchoolRecord = { id: `s${schoolSequence}`, ...input };
      schools.push(school);
      notify();
      return school;
    },
    updateSchool(id, input) {
      const school = schools.find((item) => item.id === id);
      if (!school) return undefined;
      school.name = input.name;
      school.address = input.address;
      notify();
      return school;
    },
    deleteSchool(id) {
      const index = schools.findIndex((school) => school.id === id);
      if (index === -1) return false;
      schools.splice(index, 1);
      // Cascade: a school never leaves orphaned classes behind.
      for (let i = classes.length - 1; i >= 0; i -= 1) {
        if (classes[i]?.schoolId === id) classes.splice(i, 1);
      }
      notify();
      return true;
    },
    countClasses(schoolId) {
      return classes.reduce((total, item) => (item.schoolId === schoolId ? total + 1 : total), 0);
    },
    listClasses() {
      return classes;
    },
    listClassesBySchool(schoolId) {
      return classes.filter((item) => item.schoolId === schoolId);
    },
    findClass(id) {
      return classes.find((item) => item.id === id);
    },
    createClass(input) {
      classSequence += 1;
      const schoolClass: ClassRecord = { id: `c${classSequence}`, ...input };
      classes.push(schoolClass);
      notify();
      return schoolClass;
    },
    updateClass(id, input) {
      const schoolClass = classes.find((item) => item.id === id);
      if (!schoolClass) return undefined;
      schoolClass.name = input.name;
      schoolClass.shift = input.shift;
      schoolClass.schoolYear = input.schoolYear;
      notify();
      return schoolClass;
    },
    deleteClass(id) {
      const index = classes.findIndex((item) => item.id === id);
      if (index === -1) return false;
      classes.splice(index, 1);
      notify();
      return true;
    },
    snapshot() {
      return {
        schools: schools.map((item) => ({ ...item })),
        classes: classes.map((item) => ({ ...item })),
      };
    },
  };
}
