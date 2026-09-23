import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const reportDefinition: RouteRecordRaw[] = [
  {
    name: 'report-definition',
    path: ':id/report-definition',
    component: () =>
      import('@/pages/report/report-definition/ReportDefinitionPage.vue'),
    meta: {
      ...adminPrivateMeta,
      moduleKey: 'report',
    },
  },
];
