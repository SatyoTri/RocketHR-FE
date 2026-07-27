import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPermissionMeta } from '../app-type';

const employeeRoutes: RouteRecordRaw[] = [
  {
    path: '/employee',
    component: ModuleLayout,
    meta: {
      ...adminPermissionMeta('employee.employee-list.view'),
      moduleKey: 'employee',
    },

    children: [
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
        path: ':id',
        component: () => import('@/pages/employee/EmployeeFormPage.vue'),
        meta: {
          ...adminPermissionMeta('employee.employee-list.view'),
          moduleKey: 'employee',
        },

        children: [
          {
            name: 'employee-detail',
            path: '',
            component: () =>
              import('@/pages/employee/EmployeeFormDetailPage.vue'),
            meta: {
              ...adminPermissionMeta('employee.employee-list.view'),
              moduleKey: 'employee',
            },
          },

          {
            name: 'employee-history',
            path: 'history',
            component: () => import('@/pages/employee/ContractsPage.vue'),
            meta: {
              ...adminPermissionMeta('employee.employee-list.history'),
              moduleKey: 'employee',
            },
          },

          {
            name: 'employee-employment',
            path: 'employment',
            component: () => import('@/pages/employee/PositionsPage.vue'),
            meta: {
              ...adminPermissionMeta('employee.employee-list.view'),
              moduleKey: 'employee',
            },
          },
          {
            name: 'employee-edit',
            path: 'edit',
            component: () =>
              import('@/pages/employee/EmployeeFormDetailPage.vue'),
            meta: {
              ...adminPermissionMeta('employee.employee-list.edit'),
              moduleKey: 'employee',
            },
          },
        ],
      },
      {
        name: 'employee-education',
        path: 'education',
        component: () =>
          import('@/pages/employee/education/EducationTablePage.vue'),
        meta: {
          moduleKey: 'employee',
        },
      },
      {
        name: 'employee-education-detail',
        path: 'education/:id',
        component: () =>
          import('@/pages/employee/education/EducationFormPage.vue'),
        meta: {
          moduleKey: 'employee',
        },
      },
      {
        name: 'employee-education-edit',
        path: 'education/:id',
        component: () =>
          import('@/pages/employee/education/EducationFormPage.vue'),
        meta: {
          moduleKey: 'employee',
        },
      },
      {
        name: 'employee-education-create',
        path: 'education',
        component: () =>
          import('@/pages/employee/education/EducationFormPage.vue'),
        meta: {
          moduleKey: 'employee',
        },
      },
    ],
  },
];

export { employeeRoutes };
