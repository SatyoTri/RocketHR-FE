import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPrivateMeta } from '../app-type';

import EmployeeDashboardPage from '@/pages/Employee/DashboardPage.vue';
import EmployeeListPage from '@/pages/Employee/ListPage.vue';
import EmployeePositionsPage from '@/pages/Employee/PositionsPage.vue';
import EmployeeContractsPage from '@/pages/Employee/ContractsPage.vue';
import EmployeeFormDetailPage from '@/pages/Employee/EmployeeFormDetailPage.vue';

const employeeRoutes: RouteRecordRaw[] = [
  {
    path: '/employee',
    component: ModuleLayout,
    meta: { ...adminPrivateMeta, moduleKey: 'employee' },
    children: [
      { path: '', redirect: '/employee/dashboard' },
      {
        name: 'employee-dashboard',
        path: 'dashboard',
        component: EmployeeDashboardPage,
        meta: { ...adminPrivateMeta, moduleKey: 'employee' },
      },
      {
        name: 'employee-list',
        path: 'list',
        component: EmployeeListPage,
        meta: { ...adminPrivateMeta, moduleKey: 'employee' },
      },
      {
        name: 'employee-create',
        path: 'create',
        component: EmployeeFormDetailPage,
        meta: { ...adminPrivateMeta, moduleKey: 'employee' },
      },
      {
        name: 'employee-detail',
        path: ':id',
        component: EmployeeFormDetailPage,
        meta: { ...adminPrivateMeta, moduleKey: 'employee' },
      },
      {
        name: 'employee-positions',
        path: 'positions',
        component: EmployeePositionsPage,
        meta: { ...adminPrivateMeta, moduleKey: 'employee' },
      },
      {
        name: 'employee-contracts',
        path: 'contracts',
        component: EmployeeContractsPage,
        meta: { ...adminPrivateMeta, moduleKey: 'employee' },
      },
    ],
  },
];

export { employeeRoutes };
