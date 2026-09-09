import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';
import { setDisciplineRoutes } from './set-discipline-route';
import { companyRegulationRoutes } from './company-regulation-route';
import { employeeDisciplineRoutes } from './discipline-route';

const indexCompanyRoutes: RouteRecordRaw[] = [
  {
    path: '/company',
    component: ModuleLayout,
    meta: {
      ...adminPrivateMeta,
      ...adminPermissionMeta,
      moduleKey: 'company',
    },
    children: [
      ...setDisciplineRoutes,
      ...companyRegulationRoutes,
      ...employeeDisciplineRoutes,
    ],
  },
];

export { indexCompanyRoutes };
