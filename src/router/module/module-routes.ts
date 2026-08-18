import { RouteRecordRaw } from 'vue-router';
import { employeeRoutes } from './employee-routes';
import { settingsRoutes } from './settings-route';
import { positionRoutes } from './position-route';
import { payrollRoutes } from './payroll/payroll-routes';

const moduleRoutes: RouteRecordRaw[] = [
  ...employeeRoutes,
  ...settingsRoutes,
  ...positionRoutes,
  ...payrollRoutes,
];

export { moduleRoutes };
