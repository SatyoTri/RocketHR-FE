import { CenterLayout } from './layout';
import { adminPublicMeta } from './app-type';
import { RouteRecordRaw } from 'vue-router';

const publicRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    component: CenterLayout,
    children: [
      {
        name: 'sign-in',
        path: 'sign-in',
        component: () => import('@/pages/authentication/SignInPage.vue'),
        meta: { ...adminPublicMeta },
      },
    ],
  },
];

export { publicRoutes };
