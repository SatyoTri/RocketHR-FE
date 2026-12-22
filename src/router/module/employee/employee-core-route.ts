import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta } from '@/router/app-type';

export const employeeCoreRoutes: RouteRecordRaw[] = [
  {
    name: 'employee-dashboard',
    path: 'dashboard',
    component: () => import('@/pages/Employee/DashboardPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.employee-list.view'),
      moduleKey: 'employee',
    },
  },
  {
    name: 'employee-list',
    path: 'list',
    component: () => import('@/pages/Employee/ListPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.employee-list.view'),
      moduleKey: 'employee',
    },
  },
  {
    name: 'employee-applicants-not-generated',
    path: 'applicants/not-generated',
    component: () =>
      import(
        '@/pages/Employee/generate-employee/ApplicantNotGeneratedPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employee.employee-list.view'),
      moduleKey: 'employee',
    },
  },
  {
    name: 'applicant-detail',
    path: 'applicants/:id',
    component: () =>
      import('@/pages/Employee/generate-employee/ApplicantDetailFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.employee-list.view', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Generate Employee Detail',
    },
  },
  {
    name: 'employee-create',
    path: 'create',
    component: () => import('@/pages/Employee/EmployeeCreateFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.employee-list.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Personal Create',
      breadcrumbParents: [
        { label: 'Personal List', routeName: 'employee-list' },
      ],
    },
  },
];
