import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const employeeDisciplineRoutes: RouteRecordRaw[] = [
  {
    name: 'employee-discipline',
    path: 'employee-discipline',
    component: () =>
      import('@/pages/company/discipline/EmployeeDisciplinePage.vue'),
    meta: {
      ...adminPermissionMeta('company.employee-discipline.view'),
      ...adminPrivateMeta,
      moduleKey: 'company',
    },
  },
  {
    name: 'employee-discipline-create',
    path: 'employee-discipline/create',
    component: () =>
      import('@/pages/company/discipline/EmployeeDisciplineFormPage.vue'),
    meta: {
      ...adminPermissionMeta('company.employee-discipline.create', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'company',
      breadcrumb: 'Employee Discipline Create',
    },
  },
  {
    name: 'employee-discipline-edit',
    path: 'employee-discipline/:id/edit',
    component: () =>
      import('@/pages/company/discipline/EmployeeDisciplineFormPage.vue'),
    meta: {
      ...adminPermissionMeta('company.employee-discipline.edit', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'company',
      breadcrumb: 'Employee Discipline Edit',
    },
  },
  {
    name: 'employee-discipline-detail',
    path: 'employee-discipline/:id',
    component: () =>
      import('@/pages/company/discipline/EmployeeDisciplineFormPage.vue'),
    meta: {
      ...adminPermissionMeta('company.employee-discipline.view', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'company',
      breadcrumb: 'Employee Discipline Detail',
    },
  },
];
