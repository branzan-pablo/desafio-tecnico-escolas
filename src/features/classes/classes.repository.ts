import { request } from '@/shared/lib/http';

import { toSchoolClass, toSchoolClassList } from './classes.mapper';
import type { SchoolClass, SchoolClassInput } from './classes.types';

// Repository for the classes API. Classes are always scoped to a school, so the
// create call carries the schoolId alongside the form values.
export const classesRepository = {
  listBySchool(schoolId: string): Promise<SchoolClass[]> {
    return request<unknown>(`/schools/${schoolId}/classes`).then(toSchoolClassList);
  },
  create(schoolId: string, input: SchoolClassInput): Promise<SchoolClass> {
    return request<unknown>('/classes', { method: 'POST', body: { schoolId, ...input } }).then(
      toSchoolClass,
    );
  },
  update(id: string, input: SchoolClassInput): Promise<SchoolClass> {
    return request<unknown>(`/classes/${id}`, { method: 'PUT', body: input }).then(toSchoolClass);
  },
  remove(id: string): Promise<void> {
    return request<void>(`/classes/${id}`, { method: 'DELETE' });
  },
};
