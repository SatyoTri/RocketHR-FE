import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPermissionMeta } from '@/router/app-type';
import { RouteRecordRaw } from 'vue-router';
import { reportListRoutes } from './report-folder';
import { reportFolderRoutes } from './report-list';

const reportRoutes: RouteRecordRaw[] = [
  {
    path: '/report',
    component: ModuleLayout,
    meta: {
      ...adminPermissionMeta('report.report-folder.view'),
      moduleKey: 'report',
    },
    children: [
      ...reportFolderRoutes,
      ...reportListRoutes,
      {
        path: 'builder',
        name: 'report-builder',
        component: () =>
          import('@/pages/report/report-builder/ReportBuilder.vue'),
        meta: {
          reportBuilder: true,
        },
      },
      {
        name: 'report-preview',
        path: 'report-list/preview',
        component: () =>
          import('@/pages/report/report-preview/ReportPreviewPage.vue'),
        meta: {
          reportBuilder: true,
        },
      },
    ],
  },
];

export { reportRoutes };
