import { z } from 'zod';

import { SHIFTS } from './classes.types';

// Validation for the class form. The shift must be one of the known turnos and
// the school year has to be a plausible four-digit year.
export const classFormSchema = z.object({
  name: z.string().trim().min(1, 'Informe o nome da turma'),
  shift: z.enum(SHIFTS),
  schoolYear: z.coerce
    .number()
    .int('Informe um ano letivo válido')
    .min(2000, 'Ano letivo inválido')
    .max(2100, 'Ano letivo inválido'),
});

// Shape returned by the API for a class.
export const classDtoSchema = z.object({
  id: z.string(),
  schoolId: z.string(),
  name: z.string(),
  shift: z.enum(SHIFTS),
  schoolYear: z.number().int(),
});
