import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta } from '@/router/app-type';

export const employeeCoreRoutes: RouteRecordRaw[] = [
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
    name: 'employee-applicants-not-generated',
    path: 'applicants/not-generated',
    component: () =>
      import(
        '@/pages/employee/generate-employee/ApplicantNotGeneratedPage.vue'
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
      import('@/pages/employee/generate-employee/ApplicantDetailFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.employee-list.view', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Generate Employee Detail',
    },
  },
  {
    name: 'employee-onboarding',
    path: 'onboarding',
    component: () => import('@/pages/employee/EmployeeOnboardingPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.employee-list.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Onboarding Wizard',
      breadcrumbParents: [
        { label: 'Personal List', routeName: 'employee-list' },
      ],
    },
  },
  {
    name: 'employee-bulk-onboarding',
    path: 'bulk-onboarding',
    component: () => import('@/pages/employee/EmployeeBulkOnboardingPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.employee-list.create'),
      moduleKey: 'employee',
      breadcrumb: 'Bulk Onboarding',
      breadcrumbParents: [
        { label: 'Personal List', routeName: 'employee-list' },
      ],
    },
  },
  {
    name: 'employee-create',
    path: 'create',
    component: () => import('@/pages/employee/EmployeeCreateFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.employee-list.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Personal Create',
      breadcrumbParents: [
        { label: 'Personal List', routeName: 'employee-list' },
      ],
    },
  },
  {
    name: 'employee-import',
    path: 'import',
    component: () => import('@/pages/employee/PersonalImportPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.employee-list.create'),
      moduleKey: 'employee',
      breadcrumb: 'Bulk Update Personal',
    },
  },
];
