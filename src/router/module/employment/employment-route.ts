import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';
import { assignmentRoutes } from './assignment-route';
import { employementListRoutes } from './employment-list-routes';
import { severanceRoutes } from './severance-route';
import { employeePayrollRoutes } from './employee-payroll-route';
import { interfaceRoutes } from './interface-route';
import { employeeElementRoutes } from './employee-element';
import { monthToDateHeaderRoutes } from './month-to-date-header-route';

const employmentRoutes: RouteRecordRaw[] = [
  {
    path: '/employment',
    component: ModuleLayout,
    meta: {
      ...adminPrivateMeta,
      ...adminPermissionMeta,
      moduleKey: 'employment',
    },
    children: [
      ...assignmentRoutes,
      ...employementListRoutes,
      ...severanceRoutes,
      ...employeePayrollRoutes,
      ...interfaceRoutes,
      ...employeeElementRoutes,
      ...monthToDateHeaderRoutes,
    ],
  },
];

export { employmentRoutes };
