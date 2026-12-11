import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const formLetterRoutes: RouteRecordRaw[] = [
  {
    name: 'letter-form',
    path: 'letter-form',
    component: () =>
      import('@/pages/employment/form-letter/FormLetterPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.letter-form.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
];
