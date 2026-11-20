import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const assignmentRequestRoutes: RouteRecordRaw[] = [
  {
    name: 'assignment-request',
    path: 'assignment-request',
    component: () =>
      import('@/pages/employment/assignment/request/AssignmentRequestPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.assignment-request.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'assignment-request-create',
    path: 'assignment-request/create',
    component: () =>
      import(
        '@/pages/employment/assignment/request/AssignmentRequestFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.assignment-request.create', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Assignment Request Create',
    },
  },
  {
    name: 'assignment-request-edit',
    path: 'assignment-request/:id/edit',
    component: () =>
      import(
        '@/pages/employment/assignment/request/AssignmentRequestFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.assignment-request.edit', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Assignment Request Edit',
    },
  },
  {
    name: 'assignment-request-detail',
    path: 'assignment-request/:id',
    component: () =>
      import(
        '@/pages/employment/assignment/request/AssignmentRequestFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.assignment-request.view', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Assignment Request Detail',
    },
  },
];
