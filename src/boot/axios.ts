import { useAppStore } from '@/stores/app/app-store';
import { useAuthStore } from '@/stores/authentication/auth-store';
import axios, { AxiosInstance } from 'axios';

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $axios: AxiosInstance;
    $api: AxiosInstance;
  }
}

// Be careful when using SSR for cross-request state pollution
// due to creating a Singleton instance here;
// If any client changes this (global) instance, it might be a
// good idea to move this instance creation inside of the
// "export default () => {}" function below (which runs individually
// for each client)
const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
});

export default function setupAxios(app?: any, router?: any, store?: any) {
  const { removeToken, getTokenFromCookie } = useAuthStore(store);
  const { getDefaultRoute } = useAppStore(store);

  api.interceptors.request.use((config) => {
    const token = getTokenFromCookie();

    const publicEndpoints = ['/api/auth', '/api/public'];

    const isPublicEndpoint = publicEndpoints.some((endpoint) =>
      config.url?.startsWith(endpoint)
    );

    if (!isPublicEndpoint && token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

  api.interceptors.response.use(
    (response) => {
      return response.data;
    },
    (error) => {
      if (error.code === 'ERR_NETWORK') {
      } else if (error.response && error.response.status === 401) {
        removeToken();
        if (!error.response.config.url.startsWith('/api/auth')) {
          router?.push(getDefaultRoute());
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
