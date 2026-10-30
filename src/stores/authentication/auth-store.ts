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
            '; path=/';

          if (opts?.expires) {
            cookie += '; expires=' + new Date(opts.expires).toUTCString();
          }

          document.cookie = cookie;
        },

        remove: (name: string) => {
          document.cookie = `${encodeURIComponent(name)}=; Max-Age=0; path=/`;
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
      }

      return this.token;
    },

    removeToken() {
      this.getCookies().remove(this.getTokenName());
      this.token = '';
      this.authenticated = false;
    },

    setToken(token: string) {
      const dateExpired = new Date(this.expiredAt);

      this.getCookies().set(this.getTokenName(), token, {
        expires: dateExpired.toUTCString(),
      });

      this.authenticated = true;
    },

    async signOut() {
      const userStore = useUserStore();
      const notificationStore = useNotificationStore();

      notificationStore.disconnectSSE();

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

    async refreshAccessToken() {
      const refreshToken = this.getRefreshTokenFromCookie();

      if (!refreshToken) {
        await this.signOut();
        return;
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
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );

      this.token = response.access_token;
      this.refreshToken = response.refresh_token;

      this.expiredAt = new Date(
        Date.now() + (response.expires_in ?? 300) * 1000
      );

      this.setToken(this.token);
      this.setRefreshToken(this.refreshToken);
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
      const notificationStoree = useNotificationStore();

      try {
        // Load profile
        await userStore.loadMyProfile();

        await notificationStoree.loadNotifications();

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
