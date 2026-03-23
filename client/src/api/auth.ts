import { api } from './client';

export interface User {
  id: number;
  email: string;
  name: string;
  role: string;
  avatarUrl?: string;
}

export interface AuthResponse {
  user: User;
}

export interface MessageResponse {
  message: string;
}

export const authApi = {
  register: (data: { email: string; password: string; name: string }) =>
    api.post<AuthResponse>('/auth/register', data),

  login: (data: { email: string; password: string }) =>
    api.post<AuthResponse>('/auth/login', data),

  logout: () => api.post<MessageResponse>('/auth/logout'),

  me: () => api.get<{ user: User }>('/auth/me'),
};
