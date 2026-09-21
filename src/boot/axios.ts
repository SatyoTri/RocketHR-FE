import { useAppStore } from '@/stores/app/app-store';
import { useAuthStore } from '@/stores/authentication/auth-store';
import axios, {
  AxiosInstance,
  AxiosError,
  InternalAxiosRequestConfig,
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

const API_URL = import.meta.env.VITE_API_URL;

const api: AxiosInstance = axios.create({
  baseURL: API_URL,
});

export default function setupAxios(app?: App, router?: Router, pinia?: Pinia) {
  const authStore = useAuthStore(pinia);
  const appStore = useAppStore(pinia);

  api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = authStore.getTokenFromCookie();

      const publicEndpoints = ['/api/auth', '/api/public'];
      const isPublicEndpoint = publicEndpoints.some((endpoint) =>
        config.url?.startsWith(endpoint)
      );

      if (!isPublicEndpoint && token) {
        config.headers.set('Authorization', `Bearer ${token}`);
      }

      return config;
    },
    (error) => Promise.reject(error)
  );

  api.interceptors.response.use(
    (response) => {
      return response.data;
    },
    (error: AxiosError) => {
      if (error.code === 'ERR_NETWORK') {
        console.error('Network error detected');
      } else if (error.response && error.response.status === 401) {
        authStore.removeToken();

        const requestUrl = error.config?.url ?? '';
        if (!requestUrl.startsWith('/api/auth')) {
          router?.push(appStore.getDefaultRoute());
        }
      }

      return Promise.reject(error.response?.data ?? error);
    }
  );

  if (app) {
    app.config.globalProperties.$axios = axios;
    app.config.globalProperties.$api = api;
  }
}

export { api };
