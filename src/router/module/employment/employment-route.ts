import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';
import { assignmentRoutes } from './assignment-route';
import { employementListRoutes } from './employment-list-routes';

const employmentRoutes: RouteRecordRaw[] = [
  {
    path: '/employment',
    component: ModuleLayout,
    meta: {
      ...adminPrivateMeta,
      ...adminPermissionMeta,
      moduleKey: 'employment',
    },
    children: [...assignmentRoutes, ...employementListRoutes],
  },
];

export { employmentRoutes };
