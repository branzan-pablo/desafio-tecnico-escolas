import { request } from '@/shared/lib/http';

import { toSchool, toSchoolList } from './schools.mapper';
import type { School, SchoolInput } from './schools.types';

// Repository: the single place that knows how to reach the schools API. Swapping
// the mock for a real backend only touches this file and the http base URL.
export const schoolsRepository = {
  list(): Promise<School[]> {
    return request<unknown>('/schools').then(toSchoolList);
  },
  create(input: SchoolInput): Promise<School> {
    return request<unknown>('/schools', { method: 'POST', body: input }).then(toSchool);
  },
  update(id: string, input: SchoolInput): Promise<School> {
    return request<unknown>(`/schools/${id}`, { method: 'PUT', body: input }).then(toSchool);
  },
  remove(id: string): Promise<void> {
    return request<void>(`/schools/${id}`, { method: 'DELETE' });
  },
};
