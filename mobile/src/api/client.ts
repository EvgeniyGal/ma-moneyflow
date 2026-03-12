import axios, { AxiosError } from 'axios';
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV({ id: 'moneyflow-auth' });
const API_BASE = process.env.API_BASE_URL || 'http://localhost:4000';

export const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = storage.getString('jwt') ?? null;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (err: AxiosError<{ error?: string; details?: unknown }>) => {
    const message = err.response?.data?.error ?? err.message;
    return Promise.reject(new Error(message));
  }
);

export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ token: string }>('/auth/login', { email, password }),
  register: (email: string, password: string) =>
    api.post('/auth/register', { email, password }),
};

export const transactionsApi = {
  list: () => api.get<{ items: unknown[] }>('/transactions'),
  create: (data: Record<string, unknown>) => api.post('/transactions', data),
  update: (id: number, data: Record<string, unknown>) => api.put(`/transactions/${id}`, data),
  delete: (id: number) => api.delete(`/transactions/${id}`),
};

export const analyticsApi = {
  daily: () => api.get('/analytics/daily'),
  weekly: () => api.get('/analytics/weekly'),
  monthly: () => api.get('/analytics/monthly'),
  exportReport: (format: 'csv' | 'pdf') =>
    api.get(`/analytics/export?format=${format}`, { responseType: format === 'pdf' ? 'blob' : 'text' }),
};

export const filesApi = {
  upload: (formData: FormData) =>
    api.post('/files/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  get: (id: number) => api.get(`/files/${id}`, { responseType: 'blob' }),
};
