import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '../../app-type';

export const jobRoutes: RouteRecordRaw[] = [
  {
    name: 'job-title-group',
    path: 'job-title-group',
    component: () =>
      import('@/pages/position/job-title-group/JobTitleGroupListPage.vue'),
    meta: {
      ...adminPermissionMeta('position.job-title-group.view'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'job-title-group-create',
    path: 'job-title-group/create',
    component: () =>
      import('@/pages/position/job-title-group/JobTitleGroupFormPage.vue'),
    meta: {
      ...adminPermissionMeta('position.job-title-group.create'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'job-title-group-edit',
    path: 'job-title-group/:id/edit',
    component: () =>
      import('@/pages/position/job-title-group/JobTitleGroupFormPage.vue'),
    meta: {
      ...adminPermissionMeta('position.job-title-group.edit'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'job-title-group-detail',
    path: 'job-title-group/:id',
    component: () =>
      import('@/pages/position/job-title-group/JobTitleGroupFormPage.vue'),
    meta: {
      ...adminPermissionMeta('position.job-title-group.view'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },

  {
    name: 'job-title',
    path: 'job-title',
    component: () => import('@/pages/position/job-title/JobTitleListPage.vue'),
    meta: {
      ...adminPermissionMeta('position.job-title.view'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'job-title-create',
    path: 'job-title/create',
    component: () => import('@/pages/position/job-title/JobTitleFormPage.vue'),
    meta: {
      ...adminPermissionMeta('position.job-title.create'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'job-title-detail',
    path: 'job-title/:id',
    component: () => import('@/pages/position/job-title/JobTitleFormPage.vue'),
    meta: {
      ...adminPermissionMeta('position.job-title.view'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'job-title-edit',
    path: 'job-title/:id/edit',
    component: () => import('@/pages/position/job-title/JobTitleFormPage.vue'),
    meta: {
      ...adminPermissionMeta('position.job-title.edit'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },

  {
    name: 'job-family',
    path: 'job-family',
    component: () =>
      import('@/pages/position/job-family/JobFamilyListPage.vue'),
    meta: {
      ...adminPermissionMeta('position.job-family.view'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'job-family-edit',
    path: 'job-family/:id/edit',
    component: () =>
      import('@/pages/position/job-family/JobFamilyFormPage.vue'),
    meta: {
      ...adminPermissionMeta('position.job-family.edit'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'job-family-create',
    path: 'job-family/create',
    component: () =>
      import('@/pages/position/job-family/JobFamilyFormPage.vue'),
    meta: {
      ...adminPermissionMeta('position.job-family.create'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'job-family-detail',
    path: 'job-family/:id',
    component: () =>
      import('@/pages/position/job-family/JobFamilyFormPage.vue'),
    meta: {
      ...adminPermissionMeta('position.job-family.view'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
];
