import { RouteRecordRaw } from 'vue-router';
import { settingsRoutes } from './settings-route';
import { positionRoutes } from './position-route';
import { payrollRoutes } from './payroll/payroll-routes';
import { employmentRoutes } from './employment/employment-route';
import { employeeRoutes } from './employee/employee-route';

const moduleRoutes: RouteRecordRaw[] = [
  ...employeeRoutes,
  ...settingsRoutes,
  ...positionRoutes,
  ...payrollRoutes,
  ...employmentRoutes,
];

export { moduleRoutes };
