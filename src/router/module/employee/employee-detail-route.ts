import { adminPermissionMeta } from '@/router/app-type';
import { RouteRecordRaw } from 'vue-router';

const personalListParent = {
  label: 'Personal List',
  routeName: 'employee-list',
};

const personalDetailParents = [
  personalListParent,
  { label: 'Personal Detail', routeName: 'employee-detail' },
];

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
          breadcrumbParents: [personalListParent],
        },
      },
      {
        name: 'employee-edit',
        path: 'edit',
        component: () => import('@/pages/employee/EmployeeFormDetailPage.vue'),
        meta: {
          ...adminPermissionMeta('employee.employee-list.edit', 'detail'),
          moduleKey: 'employee',
          breadcrumb: 'Personal Edit',
          breadcrumbParents: [personalListParent],
        },
      },
      {
        name: 'education-employee',
        path: 'education',
        component: () =>
          import('@/pages/employee/education/EmployeeEducationTable.vue'),
        meta: {
          moduleKey: 'employee',
          ...adminPermissionMeta('employee.education.view', 'detail'),
          breadcrumb: 'Employee Education',
          breadcrumbParents: personalDetailParents,
        },
      },
      {
        name: 'employee-address',
        path: 'address',
        component: () =>
          import('@/pages/employee/address/EmployeeAddressListPage.vue'),
        meta: {
          moduleKey: 'employee',
          ...adminPermissionMeta('employee.address.view', 'detail'),
          breadcrumb: 'Employee Address',
          breadcrumbParents: personalDetailParents,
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
          ...adminPermissionMeta('employee.certification.view', 'detail'),
          breadcrumb: 'Employee Certification',
          breadcrumbParents: personalDetailParents,
        },
      },
      {
        name: 'employee-family',
        path: 'family',
        component: () =>
          import('@/pages/employee/family/EmployeeFamilyListPage.vue'),
        meta: {
          moduleKey: 'employee',
          ...adminPermissionMeta('employee.family.view', 'detail'),
          breadcrumb: 'Employee Family',
          breadcrumbParents: personalDetailParents,
        },
      },
      {
        name: 'employee-training',
        path: 'training',
        component: () =>
          import('@/pages/employee/training/EmployeeTrainingListPage.vue'),
        meta: {
          moduleKey: 'employee',
          ...adminPermissionMeta('employee.training.view', 'detail'),
          breadcrumb: 'Employee Training',
          breadcrumbParents: personalDetailParents,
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
          ...adminPermissionMeta('employee.work-experience.view', 'detail'),
          breadcrumb: 'Employee Work Experience',
          breadcrumbParents: personalDetailParents,
        },
      },
      {
        name: 'employee-documents',
        path: 'documents',
        component: () =>
          import('@/pages/employee/EmployeeDocumentListPage.vue'),
        meta: {
          moduleKey: 'employee',
          ...adminPermissionMeta('employee.employee-list.view', 'detail'),
          breadcrumb: 'Document Vault',
          breadcrumbParents: personalDetailParents,
        },
      },
      {
        name: 'employee-career-timeline',
        path: 'career-timeline',
        component: () =>
          import('@/pages/employee/EmployeeCareerTimelinePage.vue'),
        meta: {
          moduleKey: 'employee',
          ...adminPermissionMeta('employee.employee-list.view', 'detail'),
          breadcrumb: 'Career Timeline',
          breadcrumbParents: personalDetailParents,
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
        ...personalDetailParents,
        { label: 'Education', routeName: 'education-employee' },
      ],
    },
  },
  {
    name: 'education-employee-create',
    path: 'education/:id/create',
    component: () =>
      import('@/pages/employee/education/EmployeeEducationFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.education.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Education Create',
      breadcrumbParents: [
        ...personalDetailParents,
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
      breadcrumb: 'Education Edit',
      breadcrumbParents: [
        ...personalDetailParents,
        { label: 'Education', routeName: 'education-employee' },
      ],
    },
  },
  {
    name: 'employee-address-detail',
    path: ':id/address/:addressId',
    component: () =>
      import('@/pages/employee/address/EmployeeAdressFormPage.vue'),
    meta: {
      moduleKey: 'employee',
      ...adminPermissionMeta('employee.address.view', 'detail'),
      breadcrumb: 'Address Detail',
      breadcrumbParents: [
        ...personalDetailParents,
        { label: 'Address', routeName: 'employee-address' },
      ],
    },
  },
  {
    name: 'employee-address-edit',
    path: ':id/address/:addressId/edit',
    component: () =>
      import('@/pages/employee/address/EmployeeAdressFormPage.vue'),
    meta: {
      moduleKey: 'employee',
      ...adminPermissionMeta('employee.address.edit', 'detail'),
      breadcrumb: 'Address Edit',
      breadcrumbParents: [
        ...personalDetailParents,
        { label: 'Address', routeName: 'employee-address' },
      ],
    },
  },
  {
    name: 'employee-address-create',
    path: 'address/:id/create',
    component: () =>
      import('@/pages/employee/address/EmployeeAdressFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.address.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Address Create',
      breadcrumbParents: [
        ...personalDetailParents,
        { label: 'Address', routeName: 'employee-address' },
      ],
    },
  },
  {
    name: 'employee-profile-family-detail',
    path: ':id/family/:familyId',
    component: () => import('@/pages/employee/family/EmployeFamilyForm.vue'),
    meta: {
      moduleKey: 'employee',
      ...adminPermissionMeta('employee.family.view', 'detail'),
      breadcrumb: 'Family Detail',
      breadcrumbParents: [
        ...personalDetailParents,
        { label: 'Family', routeName: 'employee-family' },
      ],
    },
  },
  {
    name: 'employee-profile-family-edit',
    path: ':id/family/:familyId/edit',
    component: () => import('@/pages/employee/family/EmployeFamilyForm.vue'),
    meta: {
      moduleKey: 'employee',
      ...adminPermissionMeta('employee.family.edit', 'detail'),
      breadcrumb: 'Family Edit',
      breadcrumbParents: [
        ...personalDetailParents,
        { label: 'Family', routeName: 'employee-family' },
      ],
    },
  },
  {
    name: 'employee-family-create',
    path: 'family/:id/create',
    component: () => import('@/pages/employee/family/EmployeFamilyForm.vue'),
    meta: {
      ...adminPermissionMeta('employee.family.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Family Create',
      breadcrumbParents: [
        ...personalDetailParents,
        { label: 'Family', routeName: 'employee-family' },
      ],
    },
  },
  {
    name: 'employee-profile-training-detail',
    path: ':id/training/:trainingId',
    component: () =>
      import('@/pages/employee/training/EmployeeTrainingFormPage.vue'),
    meta: {
      moduleKey: 'employee',
      ...adminPermissionMeta('employee.training.view', 'detail'),
      breadcrumb: 'Training Detail',
      breadcrumbParents: [
        ...personalDetailParents,
        { label: 'Training', routeName: 'employee-training' },
      ],
    },
  },
  {
    name: 'employee-profile-training-edit',
    path: ':id/training/:trainingId/edit',
    component: () =>
      import('@/pages/employee/training/EmployeeTrainingFormPage.vue'),
    meta: {
      moduleKey: 'employee',
      ...adminPermissionMeta('employee.training.edit', 'detail'),
      breadcrumb: 'Training Edit',
      breadcrumbParents: [
        ...personalDetailParents,
        { label: 'Training', routeName: 'employee-training' },
      ],
    },
  },
  {
    name: 'employee-training-create',
    path: 'training/:id/create',
    component: () =>
      import('@/pages/employee/training/EmployeeTrainingFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.training.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Training Create',
      breadcrumbParents: [
        ...personalDetailParents,
        { label: 'Training', routeName: 'employee-training' },
      ],
    },
  },
  {
    name: 'employee-profile-work-experience-detail',
    path: ':id/experience/:workExperienceId',
    component: () =>
      import(
        '@/pages/employee/work-experience/EmployeeWorkExperienceFormPage.vue'
      ),
    meta: {
      moduleKey: 'employee',
      ...adminPermissionMeta('employee.work-experience.view', 'detail'),
      breadcrumb: 'Work Experience Detail',
      breadcrumbParents: [
        ...personalDetailParents,
        { label: 'Work Experience', routeName: 'employee-work-experience' },
      ],
    },
  },
  {
    name: 'employee-profile-work-experience-edit',
    path: ':id/experience/:workExperienceId/edit',
    component: () =>
      import(
        '@/pages/employee/work-experience/EmployeeWorkExperienceFormPage.vue'
      ),
    meta: {
      moduleKey: 'employee',
      ...adminPermissionMeta('employee.work-experience.edit', 'detail'),
      breadcrumb: 'Work Experience Edit',
      breadcrumbParents: [
        ...personalDetailParents,
        { label: 'Work Experience', routeName: 'employee-work-experience' },
      ],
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
      breadcrumbParents: [
        ...personalDetailParents,
        { label: 'Work Experience', routeName: 'employee-work-experience' },
      ],
    },
  },
  {
    name: 'employee-profile-certification-detail',
    path: ':id/certification/:certificationId',
    component: () =>
      import('@/pages/employee/certification/EmployeeCertificationForm.vue'),
    meta: {
      moduleKey: 'employee',
      ...adminPermissionMeta('employee.certification.view', 'detail'),
      breadcrumb: 'Certification Detail',
      breadcrumbParents: [
        ...personalDetailParents,
        { label: 'Certification', routeName: 'employee-certification' },
      ],
    },
  },
  {
    name: 'employee-profile-certification-edit',
    path: ':id/certification/:certificationId/edit',
    component: () =>
      import('@/pages/employee/certification/EmployeeCertificationForm.vue'),
    meta: {
      moduleKey: 'employee',
      ...adminPermissionMeta('employee.certification.edit', 'detail'),
      breadcrumb: 'Certification Edit',
      breadcrumbParents: [
        ...personalDetailParents,
        { label: 'Certification', routeName: 'employee-certification' },
      ],
    },
  },
  {
    name: 'employee-certification-create',
    path: 'certification/:id/create',
    component: () =>
      import('@/pages/employee/certification/EmployeeCertificationForm.vue'),
    meta: {
      ...adminPermissionMeta('employee.certification.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Certification Create',
      breadcrumbParents: [
        ...personalDetailParents,
        { label: 'Certification', routeName: 'employee-certification' },
      ],
    },
  },
];
