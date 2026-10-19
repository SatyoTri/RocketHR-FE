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
          breadcrumb: 'Personal Detail',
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
        meta: {
          moduleKey: 'employee',
          ...adminPermissionMeta('employee.employee-list.view', 'detail'),
          breadcrumb: 'Employee Education',
          breadcrumbParents: [
            { label: 'Personal Detail', routeName: 'employee-detail' },
          ],
        },
      },
      {
        name: 'employee-address',
        path: 'address',
        component: () =>
          import('@/pages/employee/address/EmployeeAddressListPage.vue'),
        meta: {
          moduleKey: 'employee',
          ...adminPermissionMeta('employee.employee-list.view', 'detail'),
          breadcrumb: 'Address',
        },
      },
      {
        name: 'employee-certification',
        path: 'certification',
        component: () =>
          import(
            '@/pages/employee/certification/EmployeeCertificationListPage.vue'
          ),
        meta: {
          moduleKey: 'employee',
          ...adminPermissionMeta('employee.employee-list.view', 'detail'),
          breadcrumb: 'Certification',
        },
      },
      {
        name: 'employee-family',
        path: 'family',
        component: () =>
          import('@/pages/employee/family/EmployeeFamilyListPage.vue'),
        meta: {
          moduleKey: 'employee',
          ...adminPermissionMeta('employee.employee-list.view', 'detail'),
          breadcrumb: 'Family',
        },
      },
      {
        name: 'employee-training',
        path: 'training',
        component: () =>
          import('@/pages/employee/training/EmployeeTrainingListPage.vue'),
        meta: {
          moduleKey: 'employee',
          ...adminPermissionMeta('employee.employee-list.view', 'detail'),
          breadcrumb: 'Training',
        },
      },
      {
        name: 'employee-work-experience',
        path: 'work-experience',
        component: () =>
          import(
            '@/pages/employee/work-experience/EmployeeWorkExperienceListPage.vue'
          ),
        meta: {
          moduleKey: 'employee',
          ...adminPermissionMeta('employee.employee-list.view', 'detail'),
          breadcrumb: 'Work Experience',
        },
      },
    ],
  },
  {
    name: 'employee-profile-education-detail',
    path: ':id/education/:educationId',
    component: () =>
      import('@/pages/employee/education/EmployeeEducationFormPage.vue'),
    meta: {
      moduleKey: 'employee',
      ...adminPermissionMeta('employee.education.view', 'detail'),
      breadcrumb: 'Education Detail',
      breadcrumbParents: [
        { label: 'Personal Detail', routeName: 'employee-detail' },
        { label: 'Education', routeName: 'education-employee' },
      ],
    },
  },
  {
    name: 'employee-profile-education-edit',
    path: ':id/education/:educationId/edit',
    component: () =>
      import('@/pages/employee/education/EmployeeEducationFormPage.vue'),
    meta: {
      moduleKey: 'employee',
      ...adminPermissionMeta('employee.education.edit', 'detail'),
      breadcrumb: 'Education Detail',
      breadcrumbParents: [
        { label: 'Personal Detail', routeName: 'employee-detail' },
        { label: 'Education', routeName: 'education-employee' },
      ],
    },
  },
];
