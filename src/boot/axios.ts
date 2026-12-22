import { useAppStore } from '@/stores/app/app-store';
import { useAuthStore } from '@/stores/authentication/auth-store';
import axios, {
  AxiosInstance,
  AxiosError,
  InternalAxiosRequestConfig,
  AxiosRequestConfig,
} from 'axios';
import type { App } from 'vue';
import type { Router } from 'vue-router';
import type { Pinia } from 'pinia';

declare module 'vue' {
  interface ComponentCustomProperties {
    $axios: typeof axios;
    $api: AxiosInstance;
  }
}

declare module 'axios' {
  interface AxiosRequestConfig {
    _retry?: boolean;
    skipAuthRefresh?: boolean;
  }

  interface InternalAxiosRequestConfig {
    _retry?: boolean;
    skipAuthRefresh?: boolean;
  }
}

const API_URL = import.meta.env.VITE_API_URL;

const api: AxiosInstance = axios.create({
  baseURL: API_URL,
});

export default function setupAxios(app?: App, router?: Router, pinia?: Pinia) {
  const authStore = useAuthStore(pinia);
  const appStore = useAppStore(pinia);

  const publicEndpoints = [
    '/api/auth/login',
    '/api/auth/refresh',
    '/api/auth/logout',
    '/api/auth/forgot-password',
    '/api/auth/reset-password',
    '/api/public',
  ];

  const isPublicEndpoint = (url?: string) => {
    if (!url) return false;
    if (url === '/api/auth') return true;

    return publicEndpoints.some(
      (endpoint) =>
        url === endpoint ||
        url.startsWith(`${endpoint}/`) ||
        url.startsWith(`${endpoint}?`)
    );
  };

  // REQUEST INTERCEPTOR
  api.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      const skipAuthorization =
        config.skipAuthRefresh || isPublicEndpoint(config.url);

      if (!skipAuthorization) {
        const token = await authStore.ensureValidAccessToken();

        if (token) {
          config.headers.set('Authorization', `Bearer ${token}`);
        }
      }

      return config;
    },
    (error) => Promise.reject(error)
  );

  // RESPONSE INTERCEPTOR
  api.interceptors.response.use(
    (response) => response.data,
    async (error: AxiosError) => {
      if (error.code === 'ERR_NETWORK') {
        console.error('Network error detected');
        return Promise.reject(error);
      }

      const originalRequest = error.config;

      if (error.response?.status !== 401 || !originalRequest) {
        return Promise.reject(error.response?.data ?? error);
      }

      // Do not refresh public auth endpoints
      if (
        originalRequest.skipAuthRefresh ||
        isPublicEndpoint(originalRequest.url)
      ) {
        return Promise.reject(error.response?.data ?? error);
      }

      // Prevent infinite retry
      if (originalRequest._retry) {
        return Promise.reject(error.response?.data ?? error);
      }

      originalRequest._retry = true;

      try {
        const authHeader = originalRequest.headers?.get?.('Authorization');
        const sentToken =
          typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
            ? authHeader.slice(7)
            : '';

        const currentToken = authStore.getTokenFromCookie();

        // If another request already refreshed the token, retry directly without refreshing again
        const newToken =
          currentToken &&
          currentToken !== sentToken &&
          !authStore.isTokenExpiringSoon(currentToken, 5)
            ? currentToken
            : await authStore.refreshAccessToken();

        if (!newToken) {
          throw new Error('Failed to retrieve refreshed access token');
        }

        // Retry original request
        originalRequest.headers.set('Authorization', `Bearer ${newToken}`);

        return api(originalRequest);
      } catch (refreshError) {
        // Refresh failed, terminate session
        await authStore.signOut();

        router?.push({ name: 'sign-in' });

        return Promise.reject(refreshError);
      }
    }
  );

  if (app) {
    app.config.globalProperties.$axios = axios;
    app.config.globalProperties.$api = api;
  }
}

export { api };
