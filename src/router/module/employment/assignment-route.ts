import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const assignmentRoutes: RouteRecordRaw[] = [
  {
    name: 'assignment',
    path: 'assignment',
    component: () => import('@/pages/employment/assignment/AssignmentPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.assignment.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'assignment-create',
    path: 'assignment/create',
    component: () =>
      import('@/pages/employment/assignment/AssignmentFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.assignment.create', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Assignment Create',
    },
  },
  {
    name: 'assignment-edit',
    path: 'assignment/:id/edit',
    component: () =>
      import('@/pages/employment/assignment/AssignmentFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.assignment.edit', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Assignment Edit',
    },
  },
  {
    name: 'assignment-detail',
    path: 'assignment/:id',
    component: () =>
      import('@/pages/employment/assignment/AssignmentFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.assignment.view', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Assignment Detail',
    },
  },
];
