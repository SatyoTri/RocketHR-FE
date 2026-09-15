import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPermissionMeta } from '@/router/app-type';
import { RouteRecordRaw } from 'vue-router';
import { reportListRoutes } from './report-folder';
import { reportFolderRoutes } from './report-list';
import { reportPreview } from './report-preivew';
import { reportDefinition } from './report-definition';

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
      ...reportDefinition,
      // ...reportPreview,
      {
        path: 'builder',
        name: 'report-builder',
        component: () =>
          import('@/pages/report/report-builder/ReportBuilder.vue'),
        meta: {
          reportBuilder: true,
        },
      },
    ],
  },
];

export { reportRoutes };
