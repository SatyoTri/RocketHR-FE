import { adminPermissionMeta } from '@/router/app-type';
import { RouteRecordRaw } from 'vue-router';

export const employeeTrainingRoutes: RouteRecordRaw[] = [
  {
    name: 'training',
    path: 'training',
    component: () => import('@/pages/employee/training/TrainingListPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.training.view'),
      moduleKey: 'employee',
    },
  },
  {
    name: 'training-create',
    path: 'training/create',
    component: () => import('@/pages/employee/training/TrainingFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.training.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Training Create',
    },
  },
  {
    name: 'training-detail',
    path: 'training/:id/detail',
    component: () => import('@/pages/employee/training/TrainingFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.training.view', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Training Detail',
    },
  },
  {
    name: 'training-edit',
    path: 'training/:id/edit',
    component: () => import('@/pages/employee/training/TrainingFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.training.edit', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Training Edit',
    },
  },
  {
    name: 'employee-training-create',
    path: 'training/:id/create',
    component: () =>
      import('@/pages/employee/training/EmployeeTrainingFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.training.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Training Create',
    },
  },
];
