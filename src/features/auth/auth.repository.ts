import { request } from '@/shared/lib/http';

import { toSession } from './auth.mapper';
import type { Credentials, Session } from './auth.types';

// Repository: the single place that knows how to reach the auth API. Swapping
// the mock for a real backend only touches this file and the http base URL.
export const authRepository = {
  signIn(credentials: Credentials): Promise<Session> {
    return request<unknown>('/session', { method: 'POST', body: credentials }).then(toSession);
  },
};
