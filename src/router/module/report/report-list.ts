import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const reportFolderRoutes: RouteRecordRaw[] = [
  {
    name: 'report-folder',
    path: 'report-folder',
    component: () => import('@/pages/report/folder/ReportFolderPage.vue'),
    meta: {
      ...adminPermissionMeta('report.report-folder.view'),
      ...adminPrivateMeta,
      moduleKey: 'report',
    },
  },
  {
    name: 'report-folder-create',
    path: 'report-folder/create',
    component: () => import('@/pages/report/folder/ReportFolderFormPage.vue'),
    meta: {
      ...adminPermissionMeta('report.report-folder.create'),
      ...adminPrivateMeta,
      moduleKey: 'report',
    },
  },
  {
    name: 'report-folder-edit',
    path: 'report-folder/:id/edit',
    component: () => import('@/pages/report/folder/ReportFolderFormPage.vue'),
    meta: {
      ...adminPermissionMeta('report.report-folder.edit'),
      ...adminPrivateMeta,
      moduleKey: 'report',
    },
  },
  {
    name: 'report-folder-detail',
    path: 'report-folder/:id',
    component: () => import('@/pages/report/folder/ReportFolderFormPage.vue'),
    meta: {
      ...adminPermissionMeta('report.report-folder.view'),
      ...adminPrivateMeta,
      moduleKey: 'report',
    },
  },
];
