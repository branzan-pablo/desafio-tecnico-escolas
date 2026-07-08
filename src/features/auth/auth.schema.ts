import { z } from 'zod';

// Validation for the login form. Any well-formed email and a password of at
// least 6 characters are accepted, matching the mock backend.
export const loginFormSchema = z.object({
  email: z.string().trim().min(1, 'Informe seu e-mail').email('E-mail inválido'),
  password: z.string().min(6, 'A senha precisa ter ao menos 6 caracteres'),
});

// Shape the mock backend returns when a login succeeds.
export const sessionDtoSchema = z.object({
  token: z.string(),
  user: z.object({
    id: z.string(),
    name: z.string(),
    email: z.string(),
  }),
});
