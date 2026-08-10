import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPermissionMeta, adminPrivateMeta } from '../app-type';

const positionRoutes: RouteRecordRaw[] = [
  {
    path: '/position',
    component: ModuleLayout,
    meta: {
      // ...adminPermissionMeta('settings.role-list.view'),
      ...adminPrivateMeta,
      moduleKey: 'position',
    },
    children: [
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

      /// JOB TITLE
      {
        name: 'job-title',
        path: 'job-title',
        component: () =>
          import('@/pages/position/job-title/JobTitleListPage.vue'),
        meta: {
          ...adminPermissionMeta('position.job-title.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'job-title-create',
        path: 'job-title/create',
        component: () =>
          import('@/pages/position/job-title/JobTitleFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.job-title.create'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'job-title-detail',
        path: 'job-title/:id',
        component: () =>
          import('@/pages/position/job-title/JobTitleFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.job-title.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'job-title-edit',
        path: 'job-title/:id/edit',
        component: () =>
          import('@/pages/position/job-title/JobTitleFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.job-title.edit'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      //JOB FAMILY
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
      //organization-group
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
      {
        name: 'tax-location',
        path: 'tax-location',
        component: () =>
          import('@/pages/position/tax-location/TaxLocationListPage.vue'),
        meta: {
          ...adminPermissionMeta('position.organization.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'tax-location-create',
        path: 'tax-location/create',
        component: () =>
          import('@/pages/position/tax-location/TaxLocationFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.organization.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'tax-location-edit',
        path: 'tax-location/:id/edit',
        component: () =>
          import('@/pages/position/tax-location/TaxLocationFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.organization.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'tax-location-detail',
        path: 'tax-location/:id',
        component: () =>
          import('@/pages/position/tax-location/TaxLocationFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.organization.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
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
      {
        name: 'cost-center',
        path: 'cost-center',
        component: () =>
          import('@/pages/position/cost-center/CostCenterListPage.vue'),
        meta: {
          ...adminPermissionMeta('position.cost-center.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'cost-center-create',
        path: 'cost-center/create',
        component: () =>
          import('@/pages/position/cost-center/CostCenterFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.cost-center.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'cost-center-detail',
        path: 'cost-center/:id',
        component: () =>
          import('@/pages/position/cost-center/CostCenterFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.cost-center.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'cost-center-edit',
        path: 'cost-center/:id/edit',
        component: () =>
          import('@/pages/position/cost-center/CostCenterFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.company.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
    ],
  },
];

export { positionRoutes };
