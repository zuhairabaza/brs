import { http } from './http';
import type { LoginResponse, User } from './types';

export const authApi = {
  login: (username: string, password: string) =>
    http.post<LoginResponse>('/auth/login', { username, password }, true),
  me: () => http.get<User>('/auth/me'),
};
