import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '../../app-type';

export const organizationRoutes: RouteRecordRaw[] = [
  // --- ORGANIZATION GROUP ---
  {
    name: 'organization-group',
    path: 'organization-group',
    component: () =>
      import(
        '@/pages/position/organization-group/OrganizationGruopListPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('position.organization-group.view'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'organization-group-detail',
    path: 'organization-group/:id',
    component: () =>
      import(
        '@/pages/position/organization-group/OrganizationGroupFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('position.organization-group.view'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'organization-group-create',
    path: 'organization-group/create',
    component: () =>
      import(
        '@/pages/position/organization-group/OrganizationGroupFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('position.organization-group.create'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'organization-group-edit',
    path: 'organization-group/:id/edit',
    component: () =>
      import(
        '@/pages/position/organization-group/OrganizationGroupFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('position.organization-group.edit'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },

  // --- ORGANIZATION ---
  {
    name: 'organization',
    path: 'organization',
    component: () =>
      import('@/pages/position/organization/OrganizationListPage.vue'),
    meta: {
      ...adminPermissionMeta('position.organization.view'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'organization-detail',
    path: 'organization/:id',
    component: () =>
      import('@/pages/position/organization/OrganizationFormPage.vue'),
    meta: {
      ...adminPermissionMeta('position.organization.view'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'organization-create',
    path: 'organization/create',
    component: () =>
      import('@/pages/position/organization/OrganizationFormPage.vue'),
    meta: {
      ...adminPermissionMeta('position.organization.create'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'organization-edit',
    path: 'organization/:id/edit',
    component: () =>
      import('@/pages/position/organization/OrganizationFormPage.vue'),
    meta: {
      ...adminPermissionMeta('position.organization.edit'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },

  // --- COMPANY ---
  {
    name: 'company',
    path: 'company',
    component: () => import('@/pages/position/company/CompanyListPage.vue'),
    meta: {
      ...adminPermissionMeta('position.company.view'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'company-create',
    path: 'company/create',
    component: () => import('@/pages/position/company/CompanyForm.vue'),
    meta: {
      ...adminPermissionMeta('position.company.create'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'company-edit',
    path: 'company/:id/edit',
    component: () => import('@/pages/position/company/CompanyForm.vue'),
    meta: {
      ...adminPermissionMeta('position.company.edit'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
  {
    name: 'company-detail',
    path: 'company/:id',
    component: () => import('@/pages/position/company/CompanyForm.vue'),
    meta: {
      ...adminPermissionMeta('position.company.view'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
  },
];
