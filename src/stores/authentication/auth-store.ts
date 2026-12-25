import { api } from '@/boot/axios';
import router from '@/router';
import { defineStore } from 'pinia';
import {
  SignInRequestDto,
  SignInResponseDto,
  CustomAuthTokenResponse,
  AuthMeUser,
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
    currentUser: null as AuthMeUser | null,
  }),

  getters: {
    getComingSoonDialog: (state) => state.comingSoonDialog,
    getToken: (state) => state.token,
    isAuthenticated: (state) => state.authenticated,
    getRefreshToken: (state) => state.refreshToken,
    getCurrentUser: (state) => state.currentUser,
    isSuperAdmin: (state) => state.currentUser?.superAdmin === true,
    currentCompany: (state) => state.currentUser?.company ?? null,
    hasPlanModule: (state) => (moduleCode: string) => {
      if (state.currentUser?.superAdmin) return true;
      const enabled = state.currentUser?.company?.enabledModules;
      if (!enabled || enabled.length === 0) return true;
      return enabled.includes(moduleCode.toUpperCase());
    },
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
      const refreshToken = this.getRefreshTokenFromCookie();

      if (refreshToken) {
        try {
          await api.post(
            '/api/auth/logout',
            { refreshToken },
            { skipAuthRefresh: true }
          );
        } catch {
          // Best-effort token revocation; proceed with local session cleanup
        }
      }

      // Reset session
      this.isSessionInitialized = false;
      this.refreshToken = '';
      this.expiredAt = new Date();
      this.currentUser = null;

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

        const response = await api.post<
          any,
          DefaultResponse<CustomAuthTokenResponse>
        >(
          '/api/auth/refresh',
          { refreshToken },
          { skipAuthRefresh: true }
        );

        const tokenData = response?.data;
        if (!tokenData?.accessToken) {
          throw new Error('Failed to retrieve refreshed access token');
        }

        this.token = tokenData.accessToken;
        this.refreshToken = tokenData.refreshToken || refreshToken;

        this.expiredAt = new Date(
          Date.now() + (tokenData.expiresIn ?? 900) * 1000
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

    async loadAuthMe(): Promise<AuthMeUser | null> {
      const response = await api.get<any, DefaultResponse<AuthMeUser>>(
        '/api/auth/me'
      );
      this.currentUser = response?.data ?? null;
      return this.currentUser;
    },

    async forgotPassword(email: string): Promise<DefaultResponse<null>> {
      return api.post<any, DefaultResponse<null>>(
        '/api/auth/forgot-password',
        { email },
        { skipAuthRefresh: true }
      );
    },

    async resetPassword(
      token: string,
      newPassword: string
    ): Promise<DefaultResponse<null>> {
      return api.post<any, DefaultResponse<null>>(
        '/api/auth/reset-password',
        { token, newPassword },
        { skipAuthRefresh: true }
      );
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

      try {
        const authMe = await this.loadAuthMe();

        if (authMe?.superAdmin) {
          userStore.permissions = authMe.permissions ?? [];
          userStore.permissionsLoaded = true;
          this.isSessionInitialized = true;
          return;
        }

        // Load tenant user profile & permissions
        try {
          await userStore.loadMyProfile();
        } catch (profileErr) {
          console.warn('Unable to load /hcadmin/me profile:', profileErr);
        }

        if (!userStore.permissionsLoaded) {
          if (authMe?.permissions && authMe.permissions.length > 0) {
            userStore.permissions = authMe.permissions;
            userStore.permissionsLoaded = true;
          } else {
            await userStore.loadMyPermission();
          }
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
      const response = await api.post<
        any,
        DefaultResponse<CustomAuthTokenResponse>
      >(
        '/api/auth/login',
        {
          username: params.username,
          email: params.email,
          password: params.password,
        },
        { skipAuthRefresh: true }
      );

      const tokenData = response?.data;
      if (!tokenData?.accessToken) {
        throw new Error(response?.message || 'invalid username dan password');
      }

      if (tokenData.user) {
        this.currentUser = tokenData.user;
      }

      const dto: DefaultResponse<SignInResponseDto> = {
        code: response.code || '200',
        message: response.message || 'Login success',
        data: {
          token: tokenData.accessToken,
          refreshToken: tokenData.refreshToken,
          expiredAt: new Date(Date.now() + (tokenData.expiresIn ?? 900) * 1000),
        },
        errors: [],
        timestamp: new Date().toISOString(),
      };

      await this.signInSuccess(dto);

      return dto;
    },
  },
});
