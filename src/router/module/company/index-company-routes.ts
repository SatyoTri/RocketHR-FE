import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';
import { setDisciplineRoutes } from './set-discipline-route';

const indexCompanyRoutes: RouteRecordRaw[] = [
  {
    path: '/company',
    component: ModuleLayout,
    meta: {
      ...adminPrivateMeta,
      ...adminPermissionMeta,
      moduleKey: 'company',
    },
    children: [...setDisciplineRoutes],
  },
];

export { indexCompanyRoutes };
