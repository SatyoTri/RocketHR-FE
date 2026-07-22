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
        component: () => import('@/pages/role/RoleListPage.vue'),
        meta: { ...adminPrivateMeta, moduleKey: 'settings' },
      },
      {
        name: 'role-create',
        path: 'role/create',
        component: () => import('@/pages/role/RoleFormPage.vue'),
        meta: { ...adminPrivateMeta, moduleKey: 'settings' },
      },
      {
        name: 'role-detail',
        path: 'role/:id',
        component: () => import('@/pages/role/RoleFormPage.vue'),
        meta: { ...adminPrivateMeta, moduleKey: 'settings' },
      },
      {
        name: 'role-edit',
        path: 'role/:id/edit',
        component: () => import('@/pages/role/RoleFormPage.vue'),
        meta: { ...adminPrivateMeta, moduleKey: 'settings' },
      },
      // {
      //   name: 'role-permission-list',
      //   path: 'role-permission',
      //   component: () =>
      //     import('@/pages/role-permission/RolePermissionListPage.vue'),
      //   meta: { ...adminPrivateMeta, moduleKey: 'settings' },
      // },
      // {
      //   name: 'role-permission-create',
      //   path: 'role-permission/create',
      //   component: () =>
      //     import('@/pages/role-permission/RolePermissionFormPage.vue'),
      //   meta: { ...adminPrivateMeta, moduleKey: 'settings' },
      // },
      // {
      //   name: 'role-permission-edit',
      //   path: 'role-permission/:id/create',
      //   component: () =>
      //     import('@/pages/role-permission/RolePermissionFormPage.vue'),
      //   meta: { ...adminPrivateMeta, moduleKey: 'settings' },
      // },
      // {
      //   name: 'role-permission-detail',
      //   path: 'role-permission/:id',
      //   component: () =>
      //     import('@/pages/role-permission/RolePermissionFormPage.vue'),
      //   meta: { ...adminPrivateMeta, moduleKey: 'settings' },
      // },
    ],
  },
];

export { settingsRoutes };
