import { api } from '@/boot/axios';
import router from '@/router';
import { defineStore } from 'pinia';
import {
  SignInRequestDto,
  SignInResponseDto,
  KeycloakTokenResponse,
} from './auth';
import { DefaultResponse } from '@/types/response';
import { useUserStore } from '../user/user-store';
import { useNotificationStore } from '../notification/notification-store';

let refreshTokenPromise: Promise<string> | null = null;

function decodeJwtExp(token: string): number | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;

    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      '='
    );
    const payload = JSON.parse(atob(padded)) as { exp?: unknown };

    return typeof payload.exp === 'number' ? payload.exp : null;
  } catch {
    return null;
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: '',
    authenticated: false,
    expiredAt: new Date(),
    comingSoonDialog: 0,
    refreshToken: '',
    isSessionInitialized: false,
  }),

  getters: {
    getComingSoonDialog: (state) => state.comingSoonDialog,
    getToken: (state) => state.token,
    isAuthenticated: (state) => state.authenticated,
    getRefreshToken: (state) => state.refreshToken,
  },

  actions: {
    getCookies() {
      return {
        get: (name: string) => {
          const match = document.cookie.match(
            new RegExp('(^| )' + name + '=([^;]+)')
          );

          return match ? decodeURIComponent(match[2]) : null;
        },

        set: (name: string, value: string, opts?: any) => {
          let cookie =
            encodeURIComponent(name) +
            '=' +
            encodeURIComponent(value) +
            '; path=/; SameSite=Lax';

          if (opts?.expires) {
            cookie += '; expires=' + new Date(opts.expires).toUTCString();
          }

          if (window.location.protocol === 'https:') {
            cookie += '; Secure';
          }

          document.cookie = cookie;
        },

        remove: (name: string) => {
          const secureFlag =
            window.location.protocol === 'https:' ? '; Secure' : '';
          document.cookie = `${encodeURIComponent(
            name
          )}=; Max-Age=0; path=/; SameSite=Lax${secureFlag}`;
        },
      };
    },

    getTokenName(): string {
      return 'admin-access-token';
    },

    authenticationTokenFromCookie(): boolean {
      const token = this.getCookies().get(this.getTokenName());

      if (token) {
        this.token = token;
        this.authenticated = true;
      } else {
        this.authenticated = false;
      }

      return this.authenticated;
    },

    getTokenFromCookie(): string {
      const token = this.getCookies().get(this.getTokenName());

      if (token) {
        this.token = token;
        this.authenticated = true;
        return token;
      }

      this.token = '';
      this.authenticated = false;
      return '';
    },

    isTokenExpiringSoon(token: string, bufferSeconds = 30): boolean {
      if (!token) return true;

      const exp = decodeJwtExp(token);
      if (!exp) return false;

      return exp * 1000 <= Date.now() + bufferSeconds * 1000;
    },

    removeToken() {
      this.getCookies().remove(this.getTokenName());
      this.token = '';
      this.authenticated = false;
    },

    setToken(token: string) {
      const dateExpired = new Date(this.expiredAt);

      this.token = token;
      this.getCookies().set(this.getTokenName(), token, {
        expires: dateExpired.toUTCString(),
      });

      this.authenticated = true;
    },

    async signOut() {
      const userStore = useUserStore();
      // const notificationStore = useNotificationStore();

      // notificationStore.disconnectSSE();

      // Reset session
      this.isSessionInitialized = false;
      this.refreshToken = '';
      this.expiredAt = new Date();

      // Reset user state
      userStore.permissions = [];
      userStore.permissionsLoaded = false;
      userStore.user = null;

      // Reset authentication cookies
      this.removeToken();
      this.getCookies().remove(this.getRefreshTokenName());

      await router.push({ name: 'sign-in' });
    },

    getRefreshTokenName() {
      return 'admin-refresh-token';
    },

    setRefreshToken(token: string) {
      this.getCookies().set(this.getRefreshTokenName(), token, {
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString(),
      });
    },

    getRefreshTokenFromCookie() {
      return this.getCookies().get(this.getRefreshTokenName());
    },

    async refreshAccessToken(): Promise<string> {
      if (refreshTokenPromise) {
        return refreshTokenPromise;
      }

      refreshTokenPromise = (async () => {
        const refreshToken = this.getRefreshTokenFromCookie();

        if (!refreshToken) {
          throw new Error('Refresh token is missing');
        }

        const body = new URLSearchParams();

        body.append('grant_type', 'refresh_token');
        body.append('client_id', import.meta.env.VITE_KEYCLOAK_CLIENT_ID || '');
        body.append('refresh_token', refreshToken);

        const clientSecret = import.meta.env.VITE_KEYCLOAK_CLIENT_SECRET;

        if (clientSecret) {
          body.append('client_secret', clientSecret);
        }

        const response = await api.post<KeycloakTokenResponse>(
          import.meta.env.VITE_KEYCLOAK_LOGIN_URL || '',
          body,
          {
            skipAuthRefresh: true,
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
          }
        );

        if (!response?.access_token) {
          throw new Error('Failed to retrieve refreshed access token');
        }

        this.token = response.access_token;
        this.refreshToken = response.refresh_token || refreshToken;

        this.expiredAt = new Date(
          Date.now() + (response.expires_in ?? 300) * 1000
        );

        this.setToken(this.token);
        this.setRefreshToken(this.refreshToken);

        return this.token;
      })().finally(() => {
        refreshTokenPromise = null;
      });

      return refreshTokenPromise;
    },

    async ensureValidAccessToken(bufferSeconds = 30): Promise<string> {
      const token = this.getTokenFromCookie();

      if (token && !this.isTokenExpiringSoon(token, bufferSeconds)) {
        return token;
      }

      if (!this.getRefreshTokenFromCookie()) {
        return token;
      }

      try {
        return await this.refreshAccessToken();
      } catch {
        return token;
      }
    },

    showComingSoonDialog() {
      this.comingSoonDialog += 1;
    },

    async initializeSession() {
      if (!this.authenticationTokenFromCookie()) {
        this.isSessionInitialized = false;
        return;
      }

      if (this.isSessionInitialized) {
        return;
      }

      const userStore = useUserStore();
      // const notificationStoree = useNotificationStore();

      try {
        // Load profile
        await userStore.loadMyProfile();

        // await notificationStoree.loadNotifications();

        // Always ensure permissions are loaded
        if (!userStore.permissionsLoaded) {
          await userStore.loadMyPermission();
        }

        this.isSessionInitialized = true;
      } catch (error) {
        this.isSessionInitialized = false;
        throw error;
      }
    },

    async signInSuccess(dto: DefaultResponse<SignInResponseDto>) {
      const { data } = dto;

      this.token = data.token;
      this.refreshToken = data.refreshToken;
      this.expiredAt = data.expiredAt;

      this.setToken(this.token);
      this.setRefreshToken(this.refreshToken);

      await this.initializeSession();
    },

    async signIn(params: SignInRequestDto) {
      try {
        await api.post('/api/auth', {
          username: params.username,
        });
      } catch {
        throw new Error('invalid username dan password');
      }
      const keycloakLoginUrl = import.meta.env.VITE_KEYCLOAK_LOGIN_URL;

      if (!keycloakLoginUrl) {
        throw new Error('VITE_KEYCLOAK_LOGIN_URL is not defined');
      }

      const clientId = import.meta.env.VITE_KEYCLOAK_CLIENT_ID || '';

      const clientSecret = import.meta.env.VITE_KEYCLOAK_CLIENT_SECRET || '';

      const scope = import.meta.env.VITE_KEYCLOAK_SCOPE || '';

      const body = new URLSearchParams();

      body.append('grant_type', 'password');
      body.append('client_id', clientId);
      body.append('username', params.username);
      body.append('password', params.password);

      if (scope) {
        body.append('scope', scope);
      }

      if (clientSecret) {
        body.append('client_secret', clientSecret);
      }

      const response = await api.post<KeycloakTokenResponse>(
        keycloakLoginUrl,
        body,
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );

      const dto: DefaultResponse<SignInResponseDto> = {
        code: '200',
        message: 'Login success',
        data: {
          token: response.access_token,
          refreshToken: response.refresh_token,
          expiredAt: new Date(Date.now() + (response.expires_in ?? 300) * 1000),
        },
        errors: [],
        timestamp: new Date().toISOString(),
      };

      await this.signInSuccess(dto);

      return dto;
    },
  },
});
