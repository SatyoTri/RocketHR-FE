import { CenterLayout } from './layout';
import { adminPublicMeta } from './app-type';
import { RouteRecordRaw } from 'vue-router';
import AuthLayout from '@/layouts/AuthLayout.vue';
import SearchLayout from '@/layouts/SearchLayout.vue';

const publicRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    component: AuthLayout,
    children: [
      {
        name: 'sign-in',
        path: 'sign-in',
        component: () => import('@/pages/authentication/SignInPage.vue'),
        meta: { ...adminPublicMeta },
      },
      {
        name: 'forgot-password',
        path: 'forgot-password',
        component: () =>
          import('@/pages/authentication/ForgotPasswordPage.vue'),
        meta: { ...adminPublicMeta },
      },
      {
        name: 'reset-password',
        path: 'reset-password',
        component: () => import('@/pages/authentication/ResetPasswordPage.vue'),
        meta: { ...adminPublicMeta },
      },
    ],
  },
  {
    path: '',
    component: SearchLayout,
    children: [
      {
        name: 'forbidden',
        path: 'forbidden',
        component: () => import('@/pages/ForbiddenPage.vue'),
        meta: { ...adminPublicMeta },
      },
    ],
  },
];

export { publicRoutes };
