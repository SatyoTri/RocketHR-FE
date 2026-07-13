import { RouteRecordRaw } from 'vue-router';
import { employeeRoutes } from './employee-routes';
import { attendanceRoutes } from './attendance-routes';
import { leaveRoutes } from './leave-routes';
import { recruitmentRoutes } from './recruitment-routes';
import { organizationRoutes } from './organization-routes';
import { payrollRoutes } from './payroll-routes';
import { performanceRoutes } from './performance-routes';
import { trainingRoutes } from './training-routes';

const moduleRoutes: RouteRecordRaw[] = [
  ...employeeRoutes,
  ...attendanceRoutes,
  ...leaveRoutes,
  ...recruitmentRoutes,
  ...organizationRoutes,
  ...payrollRoutes,
  ...performanceRoutes,
  ...trainingRoutes,
];

export { moduleRoutes };
