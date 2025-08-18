import { api } from './client';
import type { User } from '../types';

export async function login(email: string, password: string): Promise<User> {
  const { data } = await api.post('/login', { email, password });
  localStorage.setItem('b2c_token', data.token);
  return data.user as User;
}

export async function me(): Promise<User> {
  const { data } = await api.get('/me');
  return data as User;
}

export function logout(): void {
  localStorage.removeItem('b2c_token');
}
