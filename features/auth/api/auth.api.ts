import { bkendFetch } from '@/shared/api/bkend';
import type { AuthResponse } from '@/entities/user';

export const authApi = {
  signup: (email: string, password: string): Promise<AuthResponse> =>
    bkendFetch<AuthResponse>('/auth/v1/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  login: (email: string, password: string): Promise<AuthResponse> =>
    bkendFetch<AuthResponse>('/auth/v1/token?grant_type=password', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  logout: (token: string): Promise<void> =>
    bkendFetch<void>('/auth/v1/logout', { method: 'POST' }, token),
};
