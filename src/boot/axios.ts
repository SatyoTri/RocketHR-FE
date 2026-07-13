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
const api = axios.create();

export default function setupAxios(app?: any, router?: any, store?: any) {
  const { removeToken, getTokenFromCookie } = useAuthStore(store);
  const { getDefaultRoute } = useAppStore(store);

  api.interceptors.request.use((config) => {
    config.headers.Authorization = `Bearer ${getTokenFromCookie()}`;
    return config;
  });

  api.interceptors.response.use(
    (response) => {
      return response.data;
    },
    (error) => {
      if (error.code === 'ERR_NETWORK') {
        // error network
      } else if (error.response && error.response.status === 401) {
        removeToken();
        // need check if from sign in / public page
        if (
          !error.response.config.url.startsWith('/api-admin/auth') &&
          !error.response.config.url.startsWith('/api-company/auth')
        ) {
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
