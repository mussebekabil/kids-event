import axios from 'axios';
import type { Event, EventSearchParams, User, AuthResponse, ApiResponse } from '@kids-events/shared';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const eventApi = {
  search: (params: EventSearchParams) =>
    api.get<ApiResponse<Event[]>>('/events', { params }).then((res) => res.data),

  getById: (id: string) =>
    api.get<ApiResponse<Event>>(`/events/${id}`).then((res) => res.data),

  getRecommendations: () =>
    api.get<ApiResponse<Event[]>>('/events/recommendations').then((res) => res.data),
};

export const authApi = {
  register: (data: { email: string; password: string; firstName: string; lastName: string }) =>
    api.post<AuthResponse>('/auth/register', data).then((res) => res.data),

  login: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { email, password }).then((res) => res.data),
};

export const userApi = {
  getProfile: () =>
    api.get<ApiResponse<User>>('/users/profile').then((res) => res.data),

  updateProfile: (data: Partial<User>) =>
    api.put<ApiResponse<User>>('/users/profile', data).then((res) => res.data),

  getSavedEvents: () =>
    api.get<ApiResponse<Event[]>>('/users/saved-events').then((res) => res.data),

  saveEvent: (eventId: string) =>
    api.post(`/users/saved-events/${eventId}`).then((res) => res.data),

  unsaveEvent: (eventId: string) =>
    api.delete(`/users/saved-events/${eventId}`).then((res) => res.data),
};

export const reviewApi = {
  getByEvent: (eventId: string) =>
    api.get(`/reviews/event/${eventId}`).then((res) => res.data),

  create: (data: { eventId: string; rating: number; comment?: string }) =>
    api.post('/reviews', data).then((res) => res.data),

  update: (id: string, data: { rating?: number; comment?: string }) =>
    api.put(`/reviews/${id}`, data).then((res) => res.data),

  delete: (id: string) =>
    api.delete(`/reviews/${id}`).then((res) => res.data),
};
