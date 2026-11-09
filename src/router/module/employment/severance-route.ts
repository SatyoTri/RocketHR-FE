import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const severanceRoutes: RouteRecordRaw[] = [
  {
    name: 'severance',
    path: 'severances',
    component: () => import('@/pages/employment/severance/SeverancePage.vue'),
    meta: {
      ...adminPermissionMeta('employment.severance.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'severance-create',
    path: 'severances/create',
    component: () =>
      import('@/pages/employment/severance/SeveranceFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.severance.create', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Severance Create',
    },
  },
  {
    name: 'severance-edit',
    path: 'severances/:id/edit',
    component: () =>
      import('@/pages/employment/severance/SeveranceFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.severance.edit', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Severance Edit',
    },
  },
  {
    name: 'severance-detail',
    path: 'severances/:id',
    component: () =>
      import('@/pages/employment/severance/SeveranceFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.severance.view', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Severance Detail',
    },
  },
];
