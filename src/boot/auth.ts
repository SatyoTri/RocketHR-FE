import { AppType } from '@/router/app-type';
import { useAppStore } from '@/stores/app/app-store';
import { useAuthStore } from '@/stores/authentication/auth-store';

export default function registerAuthRouterGuard(router: any) {
  const { authenticationTokenFromCookie } = useAuthStore();
  const { setAppType, getDefaultRoute } = useAppStore();

  router.beforeEach(async (to: any, from: any, next: any) => {
    const isPublic = to.meta?.public;
    const appType = to.meta?.appType;
    setAppType(appType as AppType);

    if (!isPublic && !authenticationTokenFromCookie()) {
      next(getDefaultRoute());
      return;
    }
    next();
  });
}
