import { RouteRecordRaw } from 'vue-router';
import { adminPrivateMeta } from '@/router/app-type';

export const reportPreview: RouteRecordRaw[] = [
  {
    name: 'report-preview',
    path: '/preview',
    component: () =>
      import('@/pages/report/report-preview/ReportPreviewPage.vue'),
    meta: {
      ...adminPrivateMeta,
    },
  },
];
