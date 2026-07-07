import { z } from 'zod';

// Validation for the school form. The challenge requires both name and address.
export const schoolFormSchema = z.object({
  name: z.string().trim().min(1, 'Informe o nome da escola'),
  address: z.string().trim().min(1, 'Informe o endereço da escola'),
});

// Shape returned by the API for a school. classesCount is derived server-side
// so the list can show how many classes each school has.
export const schoolDtoSchema = z.object({
  id: z.string(),
  name: z.string(),
  address: z.string(),
  classesCount: z.number().int().nonnegative(),
});
