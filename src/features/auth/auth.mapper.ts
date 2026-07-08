import { sessionDtoSchema } from './auth.schema';
import type { Session } from './auth.types';

// Validates and narrows the raw login response into a typed Session.
export function toSession(data: unknown): Session {
  const dto = sessionDtoSchema.parse(data);
  return { token: dto.token, user: dto.user };
}
