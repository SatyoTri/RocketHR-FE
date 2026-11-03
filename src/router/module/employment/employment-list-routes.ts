import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const employementListRoutes: RouteRecordRaw[] = [
  {
    name: 'employment',
    path: 'employment-list',
    component: () => import('@/pages/employment/EmploymentPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.employment.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'employment-create',
    path: 'employment-list/create',
    component: () => import('@/pages/employment/EmploymentFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.employment.create', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Create Employment',
    },
  },
  {
    name: 'employment-detail-layout',
    path: 'employment-list/:id',
    component: () => import('@/pages/employment/EmploymentTabs.vue'),
    meta: {
      ...adminPermissionMeta('employment.employment.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
    children: [
      {
        name: 'employment-detail',
        path: '',
        component: () => import('@/pages/employment/EmploymentFormPage.vue'),
        meta: {
          ...adminPermissionMeta('employment.employment.view', 'detail'),
          moduleKey: 'employment',
          breadcrumb: 'Employment Detail',
        },
      },
      {
        name: 'employment-edit',
        path: 'edit',
        component: () => import('@/pages/employment/EmploymentFormPage.vue'),
        meta: {
          ...adminPermissionMeta('employment.employment.edit', 'detail'),
          moduleKey: 'employment',
          breadcrumb: 'Edit Employment',
        },
      },
      {
        name: 'employment-assignment',
        path: 'assignment',
        component: () =>
          import('@/pages/employment/assignment/EmploymentAssigmentPage.vue'),
        meta: {
          ...adminPermissionMeta('employment.assignment.view'),
          moduleKey: 'employment',
        },
      },
      {
        name: 'employment-employee-payroll',
        path: 'employee-payroll',
        component: () =>
          import('@/pages/employment/employee-payroll/EmployeePayrollPage.vue'),
        meta: {
          ...adminPermissionMeta('employment.employee-payroll.view'),
          moduleKey: 'employment',
        },
      },
      {
        name: 'employment-year-to-date-header',
        path: 'year-to-date-header',
        component: () =>
          import(
            '@/pages/employment/year-to-date-header/YearToDateHeaderPage.vue'
          ),
        meta: {
          ...adminPermissionMeta('employment.year-to-date-header.view'),
          moduleKey: 'employment',
        },
      },
      {
        name: 'employment-month-to-date-header',
        path: 'month-to-date-header',
        component: () =>
          import(
            '@/pages/employment/month-to-date-header/MonthToDateHeaderPage.vue'
          ),
        meta: {
          ...adminPermissionMeta('employment.month-to-date-header.view'),
          moduleKey: 'employment',
        },
      },
      {
        name: 'employment-employee-element',
        path: 'employee-element',
        component: () =>
          import(
            '@/pages/employment/employee-element/EmployeeElementTable.vue'
          ),
        meta: {
          ...adminPermissionMeta('employment.employee-element.view'),
          moduleKey: 'employment',
        },
      },
      {
        name: 'employment-interface',
        path: 'interface',
        component: () =>
          import('@/pages/employment/interface/InterfacePage.vue'),
        meta: {
          ...adminPermissionMeta('employment.interface.view'),
          moduleKey: 'employment',
        },
      },
      {
        name: 'employment-severance',
        path: 'severance',
        component: () =>
          import('@/pages/employment/severance/SeverancePage.vue'),
        meta: {
          ...adminPermissionMeta('employment.severance.view'),
          moduleKey: 'employment',
        },
      },
      {
        name: 'employment-discipline',
        path: 'discipline',
        component: () =>
          import('@/pages/company/discipline/EmployeeDisciplinePage.vue'),
        meta: {
          ...adminPermissionMeta('company.employee-discipline.view'),
          moduleKey: 'employment',
        },
      },
    ],
  },
];
