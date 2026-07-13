import { RouteRecordRaw } from 'vue-router';
import { publicRoutes } from './public-routes';
import { privateRoute } from './private-routes';
import { moduleRoutes } from './module/module-routes';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    children: [...privateRoute, ...publicRoutes, ...moduleRoutes],
  },

  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue'),
  },
];

export default routes;
