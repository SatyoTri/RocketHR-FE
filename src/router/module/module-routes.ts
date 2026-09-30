import { RouteRecordRaw } from 'vue-router';
import { settingsRoutes } from './settings-route';
import { positionRoutes } from './position-route';
import { payrollRoutes } from './payroll/payroll-routes';
import { employmentRoutes } from './employment/employment-route';
import { employeeRoutes } from './employee/employee-route';
import { indexCompanyRoutes } from './company/index-company-routes';
import { reportRoutes } from './report/report';
import { reportPreview } from './report/report-preivew';
import { globalSearchRoutes } from './global-search-route';

const moduleRoutes: RouteRecordRaw[] = [
  ...employeeRoutes,
  ...settingsRoutes,
  ...positionRoutes,
  ...payrollRoutes,
  ...employmentRoutes,
  ...indexCompanyRoutes,
  ...reportRoutes,
  ...reportPreview,
  ...globalSearchRoutes,
];

export { moduleRoutes };
