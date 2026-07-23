import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPermissionMeta, adminPrivateMeta } from '../app-type';

const employeeRoutes: RouteRecordRaw[] = [
  {
    path: '/employee',
    component: ModuleLayout,
    meta: {
      ...adminPermissionMeta('employee.employee-list.view'),
      moduleKey: 'employee',
    },
    children: [
      { path: '', redirect: '/employee/list' },
      {
        name: 'employee-dashboard',
        path: 'dashboard',
        component: () => import('@/pages/employee/DashboardPage.vue'),
        meta: {
          ...adminPermissionMeta('employee.employee-list.view'),
          moduleKey: 'employee',
        },
      },
      {
        name: 'employee-list',
        path: 'list',
        component: () => import('@/pages/employee/ListPage.vue'),
        meta: {
          ...adminPermissionMeta('employee.employee-list.view'),
          moduleKey: 'employee',
        },
      },
      {
        name: 'employee-create',
        path: 'create',
        component: () => import('@/pages/employee/EmployeeFormPage.vue'),
        meta: {
          ...adminPermissionMeta('employee.employee-list.create'),
          moduleKey: 'employee',
        },
      },
      {
        name: 'employee-detail',
        path: ':id',
        component: () => import('@/pages/employee/EmployeeFormPage.vue'),
        meta: {
          ...adminPermissionMeta('employee.employee-list.view'),
          moduleKey: 'employee',
        },
      },
      {
        name: 'employee-edit',
        path: ':id/edit',
        component: () => import('@/pages/employee/EmployeeFormPage.vue'),
        meta: {
          ...adminPermissionMeta('employee.employee-list.edit'),
          moduleKey: 'employee',
        },
      },
    ],
  },
];

export { employeeRoutes };
