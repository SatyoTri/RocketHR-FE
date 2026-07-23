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

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: '',
    authenticated: false,
    expiredAt: new Date(),
    comingSoonDialog: 0,
  }),

  getters: {
    getComingSoonDialog: (state) => state.comingSoonDialog,
    getToken: (state) => state.token,
    isAuthenticated: (state) => state.authenticated,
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

      userStore.permissions = [];
      userStore.user = null;

      this.removeToken();
      await router.push({ name: 'sign-in' });
    },

    async signInSuccess(dto: DefaultResponse<SignInResponseDto>) {
      const { data } = dto;

      this.token = data.token;
      this.expiredAt = data.expiredAt;

      this.setToken(this.token);

      const userStore = useUserStore();

      // await userStore.loadMyProfile();
      await userStore.loadMyPermission();
    },

    async signIn(params: SignInRequestDto) {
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
          expiredAt: new Date(Date.now() + (response.expires_in ?? 300) * 1000),
        },
        errors: [],
        timestamp: new Date().toISOString(),
      };

      await this.signInSuccess(dto);

      return dto;
    },

    showComingSoonDialog() {
      this.comingSoonDialog += 1;
    },
  },
});
