import { adminPermissionMeta } from '@/router/app-type';
import { RouteRecordRaw } from 'vue-router';

export const employeeDetailRoutes: RouteRecordRaw[] = [
  {
    path: ':id',
    component: () => import('@/pages/employee/EmployeeTabs.vue'),
    meta: {
      ...adminPermissionMeta('employee.employee-list.view'),
      moduleKey: 'employee',
    },
    children: [
      {
        name: 'employee-detail',
        path: '',
        component: () => import('@/pages/employee/EmployeeFormDetailPage.vue'),
        meta: {
          ...adminPermissionMeta('employee.employee-list.view', 'detail'),
          moduleKey: 'employee',
        },
      },
      {
        name: 'employee-edit',
        path: 'edit',
        component: () => import('@/pages/employee/EmployeeFormDetailPage.vue'),
        meta: {
          ...adminPermissionMeta('employee.employee-list.edit', 'detail'),
          moduleKey: 'employee',
        },
      },
      {
        name: 'education-employee',
        path: 'education',
        component: () =>
          import('@/pages/employee/education/EmployeeEducationTable.vue'),
        meta: { moduleKey: 'employee' },
      },
      {
        name: 'employee-address',
        path: 'address',
        component: () =>
          import('@/pages/employee/address/EmployeeAddressListPage.vue'),
        meta: { moduleKey: 'employee' },
      },
      {
        name: 'employee-certification',
        path: 'certification',
        component: () =>
          import(
            '@/pages/employee/certification/EmployeeCertificationListPage.vue'
          ),
        meta: { moduleKey: 'employee' },
      },
      {
        name: 'employee-family',
        path: 'family',
        component: () =>
          import('@/pages/employee/family/EmployeeFamilyListPage.vue'),
        meta: { moduleKey: 'employee' },
      },
      {
        name: 'employee-training',
        path: 'training',
        component: () =>
          import('@/pages/employee/training/EmployeeTrainingListPage.vue'),
        meta: { moduleKey: 'employee' },
      },
      {
        name: 'employee-work-experience',
        path: 'work-experience',
        component: () =>
          import(
            '@/pages/employee/work-experience/EmployeeWorkExperienceListPage.vue'
          ),
        meta: { moduleKey: 'employee' },
      },
    ],
  },
];
