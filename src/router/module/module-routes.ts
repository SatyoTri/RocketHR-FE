import { RouteRecordRaw } from 'vue-router';
import { employeeRoutes } from './employee-routes';
import { settingsRoutes } from './settings-route';
import { positionRoutes } from './position-route';

const moduleRoutes: RouteRecordRaw[] = [
  ...employeeRoutes,
  ...settingsRoutes,
  ...positionRoutes,
];

export { moduleRoutes };
