import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPrivateMeta } from '../app-type';

const employeeRoutes: RouteRecordRaw[] = [
  {
    path: '/employee',
    component: ModuleLayout,
    meta: { ...adminPrivateMeta, moduleKey: 'employee' },
    children: [
      { path: '', redirect: '/employee/list' },
      {
        name: 'employee-dashboard',
        path: 'dashboard',
        component: () => import('@/pages/Employee/DashboardPage.vue'),
        meta: { ...adminPrivateMeta, moduleKey: 'employee' },
      },
      {
        name: 'employee-list',
        path: 'list',
        component: () => import('@/pages/Employee/ListPage.vue'),
        meta: { ...adminPrivateMeta, moduleKey: 'employee' },
      },
      {
        name: 'employee-create',
        path: 'create',
        component: () => import('@/pages/Employee/EmployeeFormPage.vue'),
        meta: { ...adminPrivateMeta, moduleKey: 'employee' },
      },
      {
        name: 'employee-detail',
        path: ':id',
        component: () => import('@/pages/Employee/EmployeeFormPage.vue'),
        meta: { ...adminPrivateMeta, moduleKey: 'employee' },
      },
      {
        name: 'employee-edit',
        path: ':id/edit',
        component: () => import('@/pages/Employee/EmployeeFormPage.vue'),
        meta: { ...adminPrivateMeta, moduleKey: 'employee' },
      },
      {
        name: 'employee-positions',
        path: 'positions',
        component: () => import('@/pages/Employee/PositionsPage.vue'),
        meta: { ...adminPrivateMeta, moduleKey: 'employee' },
      },
      {
        name: 'employee-contracts',
        path: 'contracts',
        component: () => import('@/pages/Employee/ContractsPage.vue'),
        meta: { ...adminPrivateMeta, moduleKey: 'employee' },
      },
    ],
  },
];

export { employeeRoutes };
