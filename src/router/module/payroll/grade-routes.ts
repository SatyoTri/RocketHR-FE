import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const gradeRoutes: RouteRecordRaw[] = [
  {
    name: 'grade',
    path: 'grade',
    component: () => import('@/pages/payroll/grade/GradeListPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.grade.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'grade-create',
    path: 'grade/create',
    component: () => import('@/pages/payroll/grade/GradeFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.grade.create'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'grade-edit',
    path: 'grade/:id/edit',
    component: () => import('@/pages/payroll/grade/GradeFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.grade.edit'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
  {
    name: 'grade-detail',
    path: 'grade/:id',
    component: () => import('@/pages/payroll/grade/GradeFormPage.vue'),
    meta: {
      ...adminPermissionMeta('payroll.grade.view'),
      ...adminPrivateMeta,
      moduleKey: 'payroll',
    },
  },
];
