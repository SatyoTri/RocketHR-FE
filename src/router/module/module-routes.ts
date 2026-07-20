import { RouteRecordRaw } from 'vue-router';
import { employeeRoutes } from './employee-routes';

const moduleRoutes: RouteRecordRaw[] = [...employeeRoutes];

export { moduleRoutes };
