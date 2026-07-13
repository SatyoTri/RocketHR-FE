import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPrivateMeta } from '../app-type';

import PerformanceDashboardPage from '@/pages/Performance/DashboardPage.vue';
import PerformanceAppraisalsPage from '@/pages/Performance/AppraisalsPage.vue';
import PerformanceGoalsPage from '@/pages/Performance/GoalsPage.vue';
import PerformanceReportsPage from '@/pages/Performance/ReportsPage.vue';

const performanceRoutes: RouteRecordRaw[] = [
  {
    path: '/performance',
    component: ModuleLayout,
    meta: { ...adminPrivateMeta, moduleKey: 'performance' },
    children: [
      { path: '', redirect: '/performance/dashboard' },
      {
        name: 'performance-dashboard',
        path: 'dashboard',
        component: PerformanceDashboardPage,
        meta: { ...adminPrivateMeta, moduleKey: 'performance' },
      },
      {
        name: 'performance-appraisals',
        path: 'appraisals',
        component: PerformanceAppraisalsPage,
        meta: { ...adminPrivateMeta, moduleKey: 'performance' },
      },
      {
        name: 'performance-goals',
        path: 'goals',
        component: PerformanceGoalsPage,
        meta: { ...adminPrivateMeta, moduleKey: 'performance' },
      },
      {
        name: 'performance-reports',
        path: 'reports',
        component: PerformanceReportsPage,
        meta: { ...adminPrivateMeta, moduleKey: 'performance' },
      },
    ],
  },
];

export { performanceRoutes };
