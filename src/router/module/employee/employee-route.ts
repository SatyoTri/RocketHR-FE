import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';

// Import semua route yang sudah dipisah
import { employeeCoreRoutes } from './employee-core-route';
import { employeeEducationRoutes } from './employee-education-route';
import { employeeAddressRoutes } from './employee-address-route';
import { employeeFamilyRoutes } from './employee-family-route';
import { employeeWorkExperienceRoutes } from './employee-work-experience-route';
import { employeeTrainingRoutes } from './employee-training-route';
import { employeeCertificationRoutes } from './employee-certifcation-route';
import { employeeDetailRoutes } from './employee-detail-route';
import { adminPermissionMeta } from '@/router/app-type';

const employeeRoutes: RouteRecordRaw[] = [
  {
    path: '/employee',
    component: ModuleLayout,
    meta: {
      ...adminPermissionMeta('employee.employee-list.view'),
      moduleKey: 'employee',
    },
    children: [
      ...employeeCoreRoutes,
      ...employeeEducationRoutes,
      ...employeeAddressRoutes,
      ...employeeFamilyRoutes,
      ...employeeWorkExperienceRoutes,
      ...employeeTrainingRoutes,
      ...employeeCertificationRoutes,

      ...employeeDetailRoutes,
    ],
  },
];

export { employeeRoutes };
