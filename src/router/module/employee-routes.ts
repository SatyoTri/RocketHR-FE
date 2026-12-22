// import { RouteRecordRaw } from 'vue-router';
// import ModuleLayout from '@/layouts/ModuleLayout.vue';
// import { adminPermissionMeta } from '../app-type';

// const employeeRoutes: RouteRecordRaw[] = [
//   {
//     path: '/employee',
//     component: ModuleLayout,
//     meta: {
//       ...adminPermissionMeta('employee.employee-list.view'),
//       moduleKey: 'employee',
//     },
//     children: [
//       //GENERAL EMPLOYEE ROUTES
//       {
//         name: 'employee-dashboard',
//         path: 'dashboard',
//         component: () => import('@/pages/Employee/DashboardPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.employee-list.view'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'employee-list',
//         path: 'list',
//         component: () => import('@/pages/Employee/ListPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.employee-list.view'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'employee-create',
//         path: 'create',
//         component: () => import('@/pages/Employee/EmployeeCreateFormPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.employee-list.create'),
//           moduleKey: 'employee',
//         },
//       },
//       // --- EDUCATION ---
//       {
//         name: 'employee-education',
//         path: 'education',
//         component: () =>
//           import('@/pages/Employee/education/EducationTablePage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.education.view'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'employee-education-create',
//         path: 'education/create',
//         component: () =>
//           import('@/pages/Employee/education/EducationFormPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.education.create'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'education-employee-create',
//         path: 'education/:id/create',
//         component: () =>
//           import('@/pages/Employee/education/EmployeeEducationFormPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.education.create'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'employee-education-detail',
//         path: 'education/:id',
//         component: () =>
//           import('@/pages/Employee/education/EducationFormPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.education.view'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'employee-education-edit',
//         path: 'education/:id/edit',
//         component: () =>
//           import('@/pages/Employee/education/EducationFormPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.education.edit'),
//           moduleKey: 'employee',
//         },
//       },

//       // --- ADDRESS ---
//       {
//         name: 'address-list',
//         path: 'address',
//         component: () => import('@/pages/Employee/address/AddressListPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.address.view'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'address-create',
//         path: 'address/create',
//         component: () => import('@/pages/Employee/address/AddressFormPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.address.create'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'address-detail',
//         path: 'address/:id',
//         component: () => import('@/pages/Employee/address/AddressFormPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.address.view'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'address-edit',
//         path: 'address/:id/edit',
//         component: () => import('@/pages/Employee/address/AddressFormPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.address.edit'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'employee-address-create',
//         path: 'address/:id/create',
//         component: () =>
//           import('@/pages/Employee/address/EmployeeAdressFormPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.address.create'),
//           moduleKey: 'employee',
//         },
//       },

//       // --- FAMILY ---
//       {
//         name: 'family',
//         path: 'family',
//         component: () => import('@/pages/Employee/family/FamilyList.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.family.view'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'family-create',
//         path: 'family/create',
//         component: () => import('@/pages/Employee/family/FamilyForm.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.family.create'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'family-detail',
//         path: 'family/:id',
//         component: () => import('@/pages/Employee/family/FamilyForm.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.family.view'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'family-edit',
//         path: 'family/:id/edit',
//         component: () => import('@/pages/Employee/family/FamilyForm.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.family.edit'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'employee-family-create',
//         path: 'family/:id/create',
//         component: () =>
//           import('@/pages/Employee/family/EmployeFamilyForm.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.family.create'),
//           moduleKey: 'employee',
//         },
//       },

//       // --- WORK EXPERIENCE ---
//       {
//         name: 'work-experience',
//         path: 'experience',
//         component: () =>
//           import('@/pages/Employee/work-experience/WorkExperienceListPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.work-experience.view'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'work-experience-create',
//         path: 'experience/create',
//         component: () =>
//           import('@/pages/Employee/work-experience/WorkExperienceFormPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.work-experience.create'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'work-experience-detail',
//         path: 'experience/:id',
//         component: () =>
//           import('@/pages/Employee/work-experience/WorkExperienceFormPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.work-experience.view'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'work-experience-edit',
//         path: 'experience/:id/edit',
//         component: () =>
//           import('@/pages/Employee/work-experience/WorkExperienceFormPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.work-experience.edit'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'employee-work-experience-create',
//         path: 'experience/:id/create',
//         component: () =>
//           import(
//             '@/pages/Employee/work-experience/EmployeeWorkExperienceFormPage.vue'
//           ),
//         meta: {
//           ...adminPermissionMeta('employee.work-experience.create'),
//           moduleKey: 'employee',
//         },
//       },

//       // --- TRAINING ---
//       {
//         name: 'training',
//         path: 'training',
//         component: () =>
//           import('@/pages/Employee/training/TrainingListPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.training.view'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'training-create',
//         path: 'training/create',
//         component: () =>
//           import('@/pages/Employee/training/TrainingFormPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.training.create'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'training-detail',
//         path: 'training/:id/detail',
//         component: () =>
//           import('@/pages/Employee/training/TrainingFormPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.training.view'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'training-edit',
//         path: 'training/:id/edit',
//         component: () =>
//           import('@/pages/Employee/training/TrainingFormPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.training.edit'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'employee-training-create',
//         path: 'training/:id/create',
//         component: () =>
//           import('@/pages/Employee/training/EmployeeTrainingFormPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.training.create'),
//           moduleKey: 'employee',
//         },
//       },

//       // --- CERTIFICATION ---
//       {
//         name: 'certification',
//         path: 'certification',
//         component: () =>
//           import('@/pages/Employee/certification/CertificationListPage.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.certification.view'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'certification-create',
//         path: 'certification/create',
//         component: () =>
//           import('@/pages/Employee/certification/CertificationForm.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.certification.create'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'certification-detail',
//         path: 'certification/:id',
//         component: () =>
//           import('@/pages/Employee/certification/CertificationForm.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.certification.view'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'certification-edit',
//         path: 'certification/:id/edit',
//         component: () =>
//           import('@/pages/Employee/certification/CertificationForm.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.certification.edit'),
//           moduleKey: 'employee',
//         },
//       },
//       {
//         name: 'employee-certification-create',
//         path: 'certification/:id/create',
//         component: () =>
//           import(
//             '@/pages/Employee/certification/EmployeeCertificationForm.vue'
//           ),
//         meta: {
//           ...adminPermissionMeta('employee.certification.create'),
//           moduleKey: 'employee',
//         },
//       },

//       // --- tabs for employee detail ---

//       {
//         path: ':id',
//         component: () => import('@/pages/Employee/EmployeeTabs.vue'),
//         meta: {
//           ...adminPermissionMeta('employee.employee-list.view'),
//           moduleKey: 'employee',
//         },
//         children: [
//           {
//             name: 'employee-detail',
//             path: '',
//             component: () =>
//               import('@/pages/Employee/EmployeeFormDetailPage.vue'),
//             meta: {
//               ...adminPermissionMeta('employee.employee-list.view'),
//               moduleKey: 'employee',
//             },
//           },
//           {
//             name: 'employee-edit',
//             path: 'edit',
//             component: () =>
//               import('@/pages/Employee/EmployeeFormDetailPage.vue'),
//             meta: {
//               ...adminPermissionMeta('employee.employee-list.edit'),
//               moduleKey: 'employee',
//             },
//           },
//           {
//             name: 'education-employee',
//             path: 'education',
//             component: () =>
//               import('@/pages/Employee/education/EmployeeEducationTable.vue'),
//             meta: { moduleKey: 'employee' },
//           },
//           {
//             name: 'employee-address',
//             path: 'address',
//             component: () =>
//               import('@/pages/Employee/address/EmployeeAddressListPage.vue'),
//             meta: { moduleKey: 'employee' },
//           },
//           {
//             name: 'employee-certification',
//             path: 'certification',
//             component: () =>
//               import(
//                 '@/pages/Employee/certification/EmployeeCertificationListPage.vue'
//               ),
//             meta: { moduleKey: 'employee' },
//           },
//           {
//             name: 'employee-family',
//             path: 'family',
//             component: () =>
//               import('@/pages/Employee/family/EmployeeFamilyListPage.vue'),
//             meta: { moduleKey: 'employee' },
//           },
//           {
//             name: 'employee-training',
//             path: 'training',
//             component: () =>
//               import('@/pages/Employee/training/EmployeeTrainingListPage.vue'),
//             meta: { moduleKey: 'employee' },
//           },
//           {
//             name: 'employee-work-experience',
//             path: 'work-experience',
//             component: () =>
//               import(
//                 '@/pages/Employee/work-experience/EmployeeWorkExperienceListPage.vue'
//               ),
//             meta: { moduleKey: 'employee' },
//           },
//         ],
//       },
//     ],
//   },
// ];

// export { employeeRoutes };
