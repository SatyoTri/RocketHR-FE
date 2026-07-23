import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPermissionMeta, adminPrivateMeta } from '../app-type';

const settingsRoutes: RouteRecordRaw[] = [
  {
    path: '/settings',
    component: ModuleLayout,
    meta: {
      ...adminPermissionMeta('settings.role-list.view'),
      ...adminPrivateMeta,
      moduleKey: 'settings',
    },
    children: [
      {
        path: '',
        redirect: '/settings/role',
      },
      {
        name: 'role-list',
        path: 'role',
        component: () => import('@/pages/role/RoleListPage.vue'),
        meta: {
          ...adminPermissionMeta('settings.role-list.view'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'role-create',
        path: 'role/create',
        component: () => import('@/pages/role/RoleFormPage.vue'),
        meta: {
          ...adminPermissionMeta('settings.role-list.create'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'role-detail',
        path: 'role/:id',
        component: () => import('@/pages/role/RoleFormPage.vue'),
        meta: {
          ...adminPermissionMeta('settings.role-list.view'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'role-edit',
        path: 'role/:id/edit',
        component: () => import('@/pages/role/RoleFormPage.vue'),
        meta: {
          ...adminPermissionMeta('settings.role-list.edit'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'user-role-list',
        path: 'user-role',
        component: () => import('@/pages/user-role/UserRoleListPage.vue'),
        meta: {
          ...adminPermissionMeta('settings.user-role-list.view'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'user-role-create',
        path: 'user-role/create',
        component: () => import('@/pages/user-role/UserRoleFormPage.vue'),
        meta: {
          ...adminPermissionMeta('settings.user-role-list.create'),
          moduleKey: 'settings',
        },
      },
      {
        name: 'user-role-edit',
        path: 'user-role/:id/edit',
        component: () => import('@/pages/user-role/UserRoleFormPage.vue'),
        meta: {
          ...adminPermissionMeta('settings.user-role-list.edit'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'user-role-detail',
        path: 'user-role/:id',
        component: () => import('@/pages/user-role/UserRoleFormPage.vue'),
        meta: {
          ...adminPermissionMeta('settings.user-role-list.view'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
    ],
  },
];

export { settingsRoutes };
