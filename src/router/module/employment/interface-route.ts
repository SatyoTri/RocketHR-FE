import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const interfaceRoutes: RouteRecordRaw[] = [
  {
    name: 'interface',
    path: 'interfaces',
    component: () => import('@/pages/employment/interface/InterfacePage.vue'),
    meta: {
      ...adminPermissionMeta('employment.interface.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'interface-create',
    path: 'interfaces/create',
    component: () =>
      import('@/pages/employment/interface/InterfaceFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.interface.create'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'interface-edit',
    path: 'interfaces/:id/edit',
    component: () =>
      import('@/pages/employment/interface/InterfaceFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.interface.edit'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'interface-detail',
    path: 'interfaces/:id',
    component: () =>
      import('@/pages/employment/interface/InterfaceFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.interface.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
];
