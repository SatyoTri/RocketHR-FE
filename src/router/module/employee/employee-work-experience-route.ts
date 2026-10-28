import { adminPermissionMeta } from '@/router/app-type';
import { RouteRecordRaw } from 'vue-router';

export const employeeWorkExperienceRoutes: RouteRecordRaw[] = [
  {
    name: 'work-experience',
    path: 'experience',
    component: () =>
      import('@/pages/employee/work-experience/WorkExperienceListPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.work-experience.view'),
      moduleKey: 'employee',
    },
  },
  {
    name: 'work-experience-create',
    path: 'experience/create',
    component: () =>
      import('@/pages/employee/work-experience/WorkExperienceFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.work-experience.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Work Experience Create',
    },
  },
  {
    name: 'work-experience-detail',
    path: 'experience/:id',
    component: () =>
      import('@/pages/employee/work-experience/WorkExperienceFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.work-experience.view', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Work Experience Detail',
    },
  },
  {
    name: 'work-experience-edit',
    path: 'experience/:id/edit',
    component: () =>
      import('@/pages/employee/work-experience/WorkExperienceFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.work-experience.edit', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Work Experience Edit',
    },
  },
  {
    name: 'employee-work-experience-create',
    path: 'experience/:id/create',
    component: () =>
      import(
        '@/pages/employee/work-experience/EmployeeWorkExperienceFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employee.work-experience.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Work Experience Create',
    },
  },
];
