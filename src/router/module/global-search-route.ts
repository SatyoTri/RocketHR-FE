import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta } from '@/router/app-type';
import PortalLayout from '@/layouts/PortalLayout.vue';

export const globalSearchRoutes: RouteRecordRaw[] = [
  {
    path: '/global-search',
    component: PortalLayout,
    meta: {
      ...adminPermissionMeta,
    },
    children: [
      {
        name: 'global-search',
        path: '',
        component: () =>
          import('@/pages/global-search/GlobalSearchResultView.vue'),
        meta: {
          ...adminPermissionMeta,
        },
      },
    ],
  },
];
