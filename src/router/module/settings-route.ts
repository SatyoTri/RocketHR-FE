import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPermissionMeta, adminPrivateMeta } from '../app-type';

const settingsRoutes: RouteRecordRaw[] = [
  {
    path: '/settings',
    component: ModuleLayout,
    meta: {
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
      {
        name: 'data-scope-management',
        path: 'data-scope',
        component: () =>
          import('@/pages/setting/data-scope/DataScopePage.vue'),
        meta: {
          ...adminPermissionMeta('security:data-scope:read'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'letter-sequence-number',
        path: 'letter-sequence-number',
        component: () =>
          import(
            '@/pages/setting/letter-sequence-number/LetterSequenceNumberPage.vue'
          ),
        meta: {
          ...adminPermissionMeta('settings.letter-sequence-number.view'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'letter-sequence-number-create',
        path: 'letter-sequence-number/create',
        component: () =>
          import(
            '@/pages/setting/letter-sequence-number/LetterSequenceNumberFormPage.vue'
          ),
        meta: {
          ...adminPermissionMeta('settings.letter-sequence-number.create'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'letter-sequence-number-edit',
        path: 'letter-sequence-number/:id/edit',
        component: () =>
          import(
            '@/pages/setting/letter-sequence-number/LetterSequenceNumberFormPage.vue'
          ),
        meta: {
          ...adminPermissionMeta('settings.letter-sequence-number.edit'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'letter-sequence-number-detail',
        path: 'letter-sequence-number/:id',
        component: () =>
          import(
            '@/pages/setting/letter-sequence-number/LetterSequenceNumberFormPage.vue'
          ),
        meta: {
          ...adminPermissionMeta('settings.letter-sequence-number.view'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'setting',
        path: 'setting-list',
        component: () => import('@/pages/setting/SettingPage.vue'),
        meta: {
          ...adminPermissionMeta('settings.setting.view'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'setting-create',
        path: 'setting-list/create',
        component: () => import('@/pages/setting/FormPage.vue'),
        meta: {
          ...adminPermissionMeta('settings.setting.create'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'setting-edit',
        path: 'setting-list/:id/edit',
        component: () => import('@/pages/setting/FormPage.vue'),
        meta: {
          ...adminPermissionMeta('settings.setting.edit'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'setting-detail',
        path: 'setting-list/:id',
        component: () => import('@/pages/setting/FormPage.vue'),
        meta: {
          ...adminPermissionMeta('settings.setting.view'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'tax-percentage',
        path: 'tax-percentage',
        component: () =>
          import('@/pages/setting/tax-percentage/TaxPercentagePage.vue'),
        meta: {
          ...adminPermissionMeta('settings.tax-percentage.view'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'tax-percentage-create',
        path: 'tax-percentage/create',
        component: () =>
          import('@/pages/setting/tax-percentage/TaxPercentageFormPage.vue'),
        meta: {
          ...adminPermissionMeta('settings.tax-percentage.create'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'tax-percentage-edit',
        path: 'tax-percentage/:id/edit',
        component: () =>
          import('@/pages/setting/tax-percentage/TaxPercentageFormPage.vue'),
        meta: {
          ...adminPermissionMeta('settings.tax-percentage.edit'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
      {
        name: 'tax-percentage-detail',
        path: 'tax-percentage/:id',
        component: () =>
          import('@/pages/setting/tax-percentage/TaxPercentageFormPage.vue'),
        meta: {
          ...adminPermissionMeta('settings.tax-percentage.view'),
          ...adminPrivateMeta,
          moduleKey: 'settings',
        },
      },
    ],
  },
];

export { settingsRoutes };
