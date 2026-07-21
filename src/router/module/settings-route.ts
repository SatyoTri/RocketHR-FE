import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPrivateMeta } from '../app-type';

const settingsRoutes: RouteRecordRaw[] = [
  {
    path: '/settings',
    component: ModuleLayout,
    meta: { ...adminPrivateMeta, moduleKey: 'settings' },
    children: [
      {
        path: '',
        redirect: '/settings/role',
      },
      {
        name: 'role-list',
        path: 'role',
        component: () => import('@/pages/Role/RoleListPage.vue'),
        meta: { ...adminPrivateMeta, moduleKey: 'settings' },
      },
      {
        name: 'role-create',
        path: 'role/create',
        component: () => import('@/pages/Role/RoleFormPage.vue'),
        meta: { ...adminPrivateMeta, moduleKey: 'settings' },
      },
      {
        name: 'role-detail',
        path: 'role/:id',
        component: () => import('@/pages/Role/RoleFormPage.vue'),
        meta: { ...adminPrivateMeta, moduleKey: 'settings' },
      },
      {
        name: 'role-edit',
        path: 'role/:id/edit',
        component: () => import('@/pages/Role/RoleFormPage.vue'),
        meta: { ...adminPrivateMeta, moduleKey: 'settings' },
      },
    ],
  },
];

export { settingsRoutes };
