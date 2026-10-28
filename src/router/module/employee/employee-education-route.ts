import { adminPermissionMeta } from '@/router/app-type';
import { RouteRecordRaw } from 'vue-router';

export const employeeEducationRoutes: RouteRecordRaw[] = [
  {
    name: 'employee-education',
    path: 'education',
    component: () =>
      import('@/pages/employee/education/EducationTablePage.vue'),
    meta: {
      ...adminPermissionMeta('employee.education.view'),
      moduleKey: 'employee',
    },
  },
  {
    name: 'employee-education-create',
    path: 'education/create',
    component: () => import('@/pages/employee/education/EducationFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.education.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Education Create',
    },
  },
  {
    name: 'education-employee-create',
    path: 'education/:id/create',
    component: () =>
      import('@/pages/employee/education/EmployeeEducationFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.education.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Education Create',
    },
  },
  {
    name: 'employee-education-detail',
    path: 'education/:id',
    component: () => import('@/pages/employee/education/EducationFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.education.view', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Education Detail',
    },
  },
  {
    name: 'employee-education-edit',
    path: 'education/:id/edit',
    component: () => import('@/pages/employee/education/EducationFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.education.edit', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Education Edit',
    },
  },
];
