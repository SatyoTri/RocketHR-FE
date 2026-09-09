import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const companyRegulationRoutes: RouteRecordRaw[] = [
  {
    name: 'company-regulation',
    path: 'company-regulation',
    component: () =>
      import('@/pages/company/company-regulation/CompanyRegulationPage.vue'),
    meta: {
      ...adminPermissionMeta('company.company-regulation.view'),
      ...adminPrivateMeta,
      moduleKey: 'company',
    },
  },
  {
    name: 'company-regulation-create',
    path: 'company-regulation/create',
    component: () =>
      import(
        '@/pages/company/company-regulation/CompanyRegulationFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('company.company-regulation.create'),
      ...adminPrivateMeta,
      moduleKey: 'company',
    },
  },
  {
    name: 'company-regulation-edit',
    path: 'company-regulation/:id/edit',
    component: () =>
      import(
        '@/pages/company/company-regulation/CompanyRegulationFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('company.company-regulation.edit'),
      ...adminPrivateMeta,
      moduleKey: 'company',
    },
  },
  {
    name: 'company-regulation-detail',
    path: 'company-regulation/:id',
    component: () =>
      import(
        '@/pages/company/company-regulation/CompanyRegulationFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('company.company-regulation.view'),
      ...adminPrivateMeta,
      moduleKey: 'company',
    },
  },
];
