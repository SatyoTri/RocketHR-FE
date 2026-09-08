import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const monthToDateDetailRoutes: RouteRecordRaw[] = [
  {
    name: 'month-to-date-detail',
    path: 'month-to-date-detail',
    component: () =>
      import(
        '@/pages/employment/month-to-date-header/month-to-date-detail/MonthToDateDetailPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.month-to-date-detail.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'month-to-date-detail-create',
    path: 'month-to-date-detail/create',
    component: () =>
      import(
        '@/pages/employment/month-to-date-header/month-to-date-detail/MonthToDateDetailFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.month-to-date-detail.create'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'month-to-date-detail-edit',
    path: 'month-to-date-detail/:id/edit',
    component: () =>
      import(
        '@/pages/employment/month-to-date-header/month-to-date-detail/MonthToDateDetailFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.month-to-date-detail.edit'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'month-to-date-detail-detail',
    path: 'month-to-date-detail/:id',
    component: () =>
      import(
        '@/pages/employment/month-to-date-header/month-to-date-detail/MonthToDateDetailFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.month-to-date-detail.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
];
