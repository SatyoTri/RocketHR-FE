import PortalLayout from '@/layouts/PortalLayout.vue';
import { adminPrivateMeta } from './app-type';
import { RouteRecordRaw } from 'vue-router';

const privateRoute: RouteRecordRaw[] = [
  {
    path: '/',
    component: PortalLayout,
    children: [
      {
        name: 'home',
        path: '/',
        component: () => import('@/pages/Menu/MenuPage.vue'),
        meta: { ...adminPrivateMeta },
      },
      // {
      //   name: 'profile',
      //   path: 'profile',
      //   component: () => import('@/pages/Profile/ProfilePage.vue'),
      //   meta: { ...adminPrivateMeta },
      // },
    ],
  },
];

export { privateRoute };
