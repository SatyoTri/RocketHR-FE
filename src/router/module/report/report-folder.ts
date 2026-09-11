import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const reportListRoutes: RouteRecordRaw[] = [
  {
    name: 'report',
    path: 'report-list',
    component: () => import('@/pages/report/ReportPage.vue'),
    meta: {
      ...adminPermissionMeta('report.report.view'),
      ...adminPrivateMeta,
      moduleKey: 'report',
    },
  },
  {
    name: 'report-create',
    path: 'report-list/create',
    component: () => import('@/pages/report/ReportFormPage.vue'),
    meta: {
      ...adminPermissionMeta('report.report.create'),
      ...adminPrivateMeta,
      moduleKey: 'report',
    },
  },
  {
    name: 'report-edit',
    path: 'reportlist/:id/edit',
    component: () => import('@/pages/report/ReportFormPage.vue'),
    meta: {
      ...adminPermissionMeta('report.report.edit'),
      ...adminPrivateMeta,
      moduleKey: 'report',
    },
  },
  {
    name: 'report-detail',
    path: 'report-list/:id',
    component: () => import('@/pages/report/ReportFormPage.vue'),
    meta: {
      ...adminPermissionMeta('report.report.view'),
      ...adminPrivateMeta,
      moduleKey: 'report',
    },
  },
];
