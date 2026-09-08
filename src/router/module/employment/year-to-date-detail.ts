import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const yearToDateDetailRoutes: RouteRecordRaw[] = [
  {
    name: 'year-to-date-detail',
    path: 'year-to-date-detail',
    component: () =>
      import(
        '@/pages/employment/year-to-date-header/year-to-date-detail/YearToDateDetailPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.year-to-date-detail.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'year-to-date-detail-create',
    path: 'year-to-date-detail/create',
    component: () =>
      import(
        '@/pages/employment/year-to-date-header/year-to-date-detail/YearToDateDetailFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.year-to-date-detail.create'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'year-to-date-detail-edit',
    path: 'year-to-date-detail/:id/edit',
    component: () =>
      import(
        '@/pages/employment/year-to-date-header/year-to-date-detail/YearToDateDetailFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.year-to-date-detail.edit'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'year-to-date-detail-detail',
    path: 'year-to-date-detail/:id',
    component: () =>
      import(
        '@/pages/employment/year-to-date-header/year-to-date-detail/YearToDateDetailFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.year-to-date-detail.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
];
