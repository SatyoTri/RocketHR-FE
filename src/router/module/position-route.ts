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
          ...adminPermissionMeta('position.job-title-group.create', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Create Job Title Group',
        },
      },
      {
        name: 'job-title-group-edit',
        path: 'job-title-group/:id/edit',
        component: () =>
          import('@/pages/position/job-title-group/JobTitleGroupFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.job-title-group.edit', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Edit Job Title Group',
        },
      },
      {
        name: 'job-title-group-detail',
        path: 'job-title-group/:id',
        component: () =>
          import('@/pages/position/job-title-group/JobTitleGroupFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.job-title-group.view', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Job Title Group Detail',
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
          ...adminPermissionMeta('position.job-title.create', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Create Job Title',
        },
      },
      {
        name: 'job-title-detail',
        path: 'job-title/:id',
        component: () =>
          import('@/pages/position/job-title/JobTitleFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.job-title.view', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Job Title Detail',
        },
      },
      {
        name: 'job-title-edit',
        path: 'job-title/:id/edit',
        component: () =>
          import('@/pages/position/job-title/JobTitleFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.job-title.edit', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Edit Job Title',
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
          ...adminPermissionMeta('position.job-family.edit', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Edit Job Family',
        },
      },
      {
        name: 'job-family-create',
        path: 'job-family/create',
        component: () =>
          import('@/pages/position/job-family/JobFamilyFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.job-family.create', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Create Job Family',
        },
      },
      {
        name: 'job-family-detail',
        path: 'job-family/:id',
        component: () =>
          import('@/pages/position/job-family/JobFamilyFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.job-family.view', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Job Family Detail',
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
          ...adminPermissionMeta('position.organization-group.view', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Organization Group Detail',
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
          ...adminPermissionMeta(
            'position.organization-group.create',
            'detail'
          ),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Create Organization Group',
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
          ...adminPermissionMeta('position.organization-group.edit', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Edit Organization Group',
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
        name: 'organization-structure',
        path: 'organization/structure',
        component: () =>
          import('@/pages/position/organization/OrganizationStructurePage.vue'),
        meta: {
          ...adminPermissionMeta('position.organization.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Organization Structure',
        },
      },
      {
        name: 'organization-detail',
        path: 'organization/:id',
        component: () =>
          import('@/pages/position/organization/OrganizationFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.organization.view', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Organization Detail',
        },
      },
      {
        name: 'organization-create',
        path: 'organization/create',
        component: () =>
          import('@/pages/position/organization/OrganizationFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.organization.create', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Create Organization',
        },
      },
      {
        name: 'organization-edit',
        path: 'organization/:id/edit',
        component: () =>
          import('@/pages/position/organization/OrganizationFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.organization.edit', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Edit Organization',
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
          ...adminPermissionMeta('position.organization.view', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Create Tax Location',
        },
      },
      {
        name: 'tax-location-edit',
        path: 'tax-location/:id/edit',
        component: () =>
          import('@/pages/position/tax-location/TaxLocationFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.organization.view', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Edit Tax Location',
        },
      },
      {
        name: 'tax-location-detail',
        path: 'tax-location/:id',
        component: () =>
          import('@/pages/position/tax-location/TaxLocationFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.organization.view', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Tax Location Detail',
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
          ...adminPermissionMeta('position.company.create', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Create Company',
        },
      },
      {
        name: 'company-edit',
        path: 'company/:id/edit',
        component: () => import('@/pages/position/company/CompanyForm.vue'),
        meta: {
          ...adminPermissionMeta('position.company.edit', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Edit Company',
        },
      },
      {
        name: 'company-detail',
        path: 'company/:id',
        component: () => import('@/pages/position/company/CompanyForm.vue'),
        meta: {
          ...adminPermissionMeta('position.company.view', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Company Detail',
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
          ...adminPermissionMeta('position.cost-center.view', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Create Cost Center',
        },
      },
      {
        name: 'cost-center-detail',
        path: 'cost-center/:id',
        component: () =>
          import('@/pages/position/cost-center/CostCenterFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.cost-center.view', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Cost Center Detail',
        },
      },
      {
        name: 'cost-center-edit',
        path: 'cost-center/:id/edit',
        component: () =>
          import('@/pages/position/cost-center/CostCenterFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.company.view', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Edit Cost Center',
        },
      },
      {
        name: 'position-group',
        path: 'position-group',
        component: () =>
          import('@/pages/position/positiongroup/PositionGroupListPage.vue'),
        meta: {
          ...adminPermissionMeta('position.position-group.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'position-group-create',
        path: 'position-group/create',
        component: () =>
          import('@/pages/position/positiongroup/PositionGroupFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.position-group.create'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'position-group-detail',
        path: 'position-group/:id',
        component: () =>
          import('@/pages/position/positiongroup/PositionGroupFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.position-group.create'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'position-group-edit',
        path: 'position-group/:id/edit',
        component: () =>
          import('@/pages/position/positiongroup/PositionGroupFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.position-group.create'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'group-location',
        path: 'group-location',
        component: () =>
          import('@/pages/position/group-position/GroupPositionListPage.vue'),
        meta: {
          ...adminPermissionMeta('position.group-location.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'group-location-create',
        path: 'group-location/create',
        component: () =>
          import('@/pages/position/group-position/GroupLocationFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.group-location.create'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'group-location-detail',
        path: 'group-location/:id',
        component: () =>
          import('@/pages/position/group-position/GroupLocationFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.group-location.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'group-location-edit',
        path: 'group-location/:id/edit',
        component: () =>
          import('@/pages/position/group-position/GroupLocationFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.group-location.edit'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'attendance-group',
        path: 'attendance-group',
        component: () =>
          import(
            '@/pages/position/attendance-group/AttendanceGroupListPage.vue'
          ),
        meta: {
          ...adminPermissionMeta('position.attendance-group.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'attendance-group-detail',
        path: 'attendance-group/:id',
        component: () =>
          import(
            '@/pages/position/attendance-group/AttendanceGroupFormPage.vue'
          ),
        meta: {
          ...adminPermissionMeta('position.attendance-group.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'attendance-group-edit',
        path: 'attendance-group/:id/edit',
        component: () =>
          import(
            '@/pages/position/attendance-group/AttendanceGroupFormPage.vue'
          ),
        meta: {
          ...adminPermissionMeta('position.attendance-group.edit'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'attendance-group-create',
        path: 'attendance-group/create',
        component: () =>
          import(
            '@/pages/position/attendance-group/AttendanceGroupFormPage.vue'
          ),
        meta: {
          ...adminPermissionMeta('position.attendance-group.create'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'regional',
        path: 'regional',
        component: () =>
          import('@/pages/position/regional/RegionalListPage.vue'),
        meta: {
          ...adminPermissionMeta('position.regional.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'regional-create',
        path: 'regional/create',
        component: () =>
          import('@/pages/position/regional/RegionalFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.regional.create'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'regional-edit',
        path: 'regional/:id/edit',
        component: () =>
          import('@/pages/position/regional/RegionalFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.regional.edit'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'regional-detail',
        path: 'regional/:id',
        component: () =>
          import('@/pages/position/regional/RegionalFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.regional.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'branch-class',
        path: 'branch-class',
        component: () =>
          import('@/pages/position/branch-class/BranchClassListPage.vue'),
        meta: {
          ...adminPermissionMeta('position.branch-class.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'branch-class-create',
        path: 'branch-class/create',
        component: () =>
          import('@/pages/position/branch-class/BranchClassFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.branch-class.create'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'branch-class-edit',
        path: 'branch-class/:id/edit',
        component: () =>
          import('@/pages/position/branch-class/BranchClassFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.branch-class.edit'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'branch-class-detail',
        path: 'branch-class/:id',
        component: () =>
          import('@/pages/position/branch-class/BranchClassFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.branch-class.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'sla',
        path: 'sla',
        component: () => import('@/pages/position/sla/SlaListPage.vue'),
        meta: {
          ...adminPermissionMeta('position.sla.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'sla-create',
        path: 'sla/create',
        component: () => import('@/pages/position/sla/SlaFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.sla.create'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'sla-edit',
        path: 'sla/:id/edit',
        component: () => import('@/pages/position/sla/SlaFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.sla.edit'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'sla-detail',
        path: 'sla/:id',
        component: () => import('@/pages/position/sla/SlaFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.sla.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'work-location',
        path: 'work-location',
        component: () =>
          import('@/pages/position/work-location/WorkLocationListPage.vue'),
        meta: {
          ...adminPermissionMeta('position.work-location.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'work-location-create',
        path: 'work-location/create',
        component: () =>
          import('@/pages/position/work-location/WorkLocationFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.work-location.create'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'work-location-edit',
        path: 'work-location/:id/edit',
        component: () =>
          import('@/pages/position/work-location/WorkLocationFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.work-location.edit'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'work-location-detail',
        path: 'work-location/:id',
        component: () =>
          import('@/pages/position/work-location/WorkLocationFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.work-location.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'mpp',
        path: 'mpp',
        component: () => import('@/pages/position/mpp/MppTable.vue'),
        meta: {
          ...adminPermissionMeta('position.mpp.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'mpp-import',
        path: 'mpp-import',
        component: () => import('@/pages/position/mpp/MppImportPage.vue'),
        meta: {
          ...adminPermissionMeta('position.mpp.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'mpp-create',
        path: 'mpp/create',
        component: () => import('@/pages/position/mpp/MppFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.mpp.create'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'mpp-edit',
        path: 'mpp/:id/edit',
        component: () => import('@/pages/position/mpp/MppFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.mpp.edit'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'mpp-detail',
        path: 'mpp/:id',
        component: () => import('@/pages/position/mpp/MppFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.mpp.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'position',
        path: 'positions',
        component: () => import('@/pages/position/PositionTablePage.vue'),
        meta: {
          ...adminPermissionMeta('position.position.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'position-create',
        path: 'positions/create',
        component: () => import('@/pages/position/PositionFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.position.create', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Create Position',
        },
      },
      {
        name: 'position-edit',
        path: 'positions/:id/edit',
        component: () => import('@/pages/position/PositionFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.position.edit', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Edit Position',
        },
      },
      {
        name: 'position-detail',
        path: 'positions/:id',
        component: () => import('@/pages/position/PositionFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.position.view', 'detail'),
          ...adminPrivateMeta,
          moduleKey: 'position',
          breadcrumb: 'Position Detail',
        },
      },
      {
        name: 'mpp-details',
        path: 'mpp-details',
        component: () =>
          import('@/pages/position/mpp/mpp-detail/MppDetailListPage.vue'),
        meta: {
          ...adminPermissionMeta('position.mpp-detail.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },

      {
        name: 'mpp-details-view',
        path: 'mpp-details/:id',
        component: () =>
          import('@/pages/position/mpp/mpp-detail/MppDetailFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.mpp-detail.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'mpp-details-create',
        path: 'mpp-details/create',
        component: () =>
          import('@/pages/position/mpp/mpp-detail/MppDetailFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.mpp-detail.create'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'mpp-details-edit',
        path: 'mpp-details/:id/edit',
        component: () =>
          import('@/pages/position/mpp/mpp-detail/MppDetailFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.mpp-detail.edit'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'mpp-transaction',
        path: 'mpp-transactions',
        component: () =>
          import('@/pages/position/mpp/mpp-transaction/MppTransactionPage.vue'),
        meta: {
          ...adminPermissionMeta('position.mpp-transaction.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'mpp-transaction-create',
        path: 'mpp-transactions/create',
        component: () =>
          import(
            '@/pages/position/mpp/mpp-transaction/MppTransactionFormPage.vue'
          ),
        meta: {
          ...adminPermissionMeta('position.mpp-transaction.create'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'mpp-transaction-edit',
        path: 'mpp-transactions/:id/edit',
        component: () =>
          import(
            '@/pages/position/mpp/mpp-transaction/MppTransactionFormPage.vue'
          ),
        meta: {
          ...adminPermissionMeta('position.mpp-transaction.edit'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'mpp-transaction-detail',
        path: 'mpp-transactions/:id',
        component: () =>
          import(
            '@/pages/position/mpp/mpp-transaction/MppTransactionFormPage.vue'
          ),
        meta: {
          ...adminPermissionMeta('position.mpp-transaction.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'fkp-header',
        path: 'fkp-headers',
        component: () =>
          import('@/pages/position/fkp-header/FkpHeaderListPage.vue'),
        meta: {
          ...adminPermissionMeta('position.fkp-header.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'fkp-header-create',
        path: 'fkp-headers/create',
        component: () =>
          import('@/pages/position/fkp-header/FkpHeaderFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.fkp-header.create'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'fkp-header-edit',
        path: 'fkp-headers/:id/edit',
        component: () =>
          import('@/pages/position/fkp-header/FkpHeaderFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.fkp-header.edit'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
      {
        name: 'fkp-header-detail',
        path: 'fkp-headers/:id',
        component: () =>
          import('@/pages/position/fkp-header/FkpHeaderFormPage.vue'),
        meta: {
          ...adminPermissionMeta('position.fkp-header.view'),
          ...adminPrivateMeta,
          moduleKey: 'position',
        },
      },
    ],
  },
];

export { positionRoutes };
