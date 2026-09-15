import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const reportPreview: RouteRecordRaw[] = [
  {
    name: 'report-preview',
    path: '/preview',
    meta: {
      ...adminPermissionMeta,
    },
    children: [
      {
        name: 'report-preview',
        component: () =>
          import('@/pages/report/report-preview/ReportPreviewPage.vue'),
        path: '/preview',
      },
    ],
  },
];
