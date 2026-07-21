import { RouteRecordRaw } from 'vue-router';
import { employeeRoutes } from './employee-routes';
import { settingsRoutes } from './settings-route';

const moduleRoutes: RouteRecordRaw[] = [...employeeRoutes, ...settingsRoutes];

export { moduleRoutes };
