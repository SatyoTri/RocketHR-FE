import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta } from '@/router/app-type';
import SearchLayout from '@/layouts/SearchLayout.vue';

export const globalSearchRoutes: RouteRecordRaw[] = [
  {
    path: '/global-search',
    component: SearchLayout,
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
