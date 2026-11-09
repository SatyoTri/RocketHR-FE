import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const monthToDateHeaderRoutes: RouteRecordRaw[] = [
  {
    name: 'month-to-date-header',
    path: 'month-to-date-header',
    component: () =>
      import(
        '@/pages/employment/month-to-date-header/MonthToDateHeaderPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.month-to-date-header.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'month-to-date-header-create',
    path: 'month-to-date-header/create',
    component: () =>
      import(
        '@/pages/employment/month-to-date-header/MonthToDateHeaderFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.month-to-date-header.create', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Month-to-Date Header Create',
    },
  },
  {
    name: 'month-to-date-header-edit',
    path: 'month-to-date-header/:id/edit',
    component: () =>
      import(
        '@/pages/employment/month-to-date-header/MonthToDateHeaderFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.month-to-date-header.edit', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Month-to-Date Header Edit',
    },
  },
  {
    name: 'month-to-date-header-detail',
    path: 'month-to-date-header/:id',
    component: () =>
      import(
        '@/pages/employment/month-to-date-header/MonthToDateHeaderFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.month-to-date-header.view', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Month-to-Date Header Detail',
    },
  },
];
