import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';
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
      {
        name: 'letter-form-preview',
        path: 'letter-form/preview',
        component: () =>
          import('@/pages/employment/form-letter/LetterPreviewPage.vue'),
        meta: {
          ...adminPermissionMeta('employment.letter-form.view'),
          ...adminPrivateMeta,
        },
      },
    ],
  },
];
