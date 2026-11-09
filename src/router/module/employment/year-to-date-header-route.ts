import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const yearToDateHeaderRoutes: RouteRecordRaw[] = [
  {
    name: 'year-to-date-header',
    path: 'year-to-date-header',
    component: () =>
      import('@/pages/employment/year-to-date-header/YearToDateHeaderPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.year-to-date-header.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'year-to-date-header-create',
    path: 'year-to-date-header/create',
    component: () =>
      import(
        '@/pages/employment/year-to-date-header/YearToDateHeaderFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.year-to-date-header.create', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Year-to-Date Header Create',
    },
  },
  {
    name: 'year-to-date-header-edit',
    path: 'year-to-date-header/:id/edit',
    component: () =>
      import(
        '@/pages/employment/year-to-date-header/YearToDateHeaderFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.year-to-date-header.edit', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Year-to-Date Header Edit',
    },
  },
  {
    name: 'year-to-date-header-detail',
    path: 'year-to-date-header/:id',
    component: () =>
      import(
        '@/pages/employment/year-to-date-header/YearToDateHeaderFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.year-to-date-header.view', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Year-to-Date Header Detail',
    },
  },
];
