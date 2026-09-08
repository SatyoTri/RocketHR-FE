import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const setDisciplineRoutes: RouteRecordRaw[] = [
  {
    name: 'set-discipline',
    path: 'set-discipline',
    component: () =>
      import('@/pages/company/set-discipline/SetDisciplinePage.vue'),
    meta: {
      ...adminPermissionMeta('company.set-discipline.view'),
      ...adminPrivateMeta,
      moduleKey: 'company',
    },
  },
  {
    name: 'set-discipline-create',
    path: 'set-discipline/create',
    component: () =>
      import('@/pages/company/set-discipline/SetDisciplineFormPage.vue'),
    meta: {
      ...adminPermissionMeta('company.set-discipline.create'),
      ...adminPrivateMeta,
      moduleKey: 'company',
    },
  },
  {
    name: 'set-discipline-edit',
    path: 'set-discipline/:id/edit',
    component: () =>
      import('@/pages/company/set-discipline/SetDisciplineFormPage.vue'),
    meta: {
      ...adminPermissionMeta('company.set-discipline.edit'),
      ...adminPrivateMeta,
      moduleKey: 'company',
    },
  },
  {
    name: 'set-discipline-detail',
    path: 'set-discipline/:id',
    component: () =>
      import('@/pages/company/set-discipline/SetDisciplineFormPage.vue'),
    meta: {
      ...adminPermissionMeta('company.set-discipline.view'),
      ...adminPrivateMeta,
      moduleKey: 'company',
    },
  },
];
