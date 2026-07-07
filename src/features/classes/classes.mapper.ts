import { classDtoSchema } from './classes.schema';
import type { SchoolClass } from './classes.types';

// Adapter: validates and converts the raw API payload into the domain model.
export function toSchoolClass(raw: unknown): SchoolClass {
  return classDtoSchema.parse(raw);
}

export function toSchoolClassList(raw: unknown): SchoolClass[] {
  return classDtoSchema.array().parse(raw);
}
