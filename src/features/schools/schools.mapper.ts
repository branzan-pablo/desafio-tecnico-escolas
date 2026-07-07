import { schoolDtoSchema } from './schools.schema';
import type { School } from './schools.types';

// Adapter: validates the raw API payload and converts it into the domain model,
// keeping the rest of the app decoupled from the transport shape. A malformed
// response fails loudly here instead of leaking bad data into the UI.
export function toSchool(raw: unknown): School {
  return schoolDtoSchema.parse(raw);
}

export function toSchoolList(raw: unknown): School[] {
  return schoolDtoSchema.array().parse(raw);
}
