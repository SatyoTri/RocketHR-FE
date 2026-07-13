import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPrivateMeta } from '../app-type';

import LeaveDashboardPage from '@/pages/Leave/DashboardPage.vue';
import LeaveRequestPage from '@/pages/Leave/RequestPage.vue';
import LeaveTypesPage from '@/pages/Leave/TypesPage.vue';
import LeaveApprovalPage from '@/pages/Leave/ApprovalPage.vue';

const leaveRoutes: RouteRecordRaw[] = [
  {
    path: '/leave',
    component: ModuleLayout,
    meta: { ...adminPrivateMeta, moduleKey: 'leave' },
    children: [
      { path: '', redirect: '/leave/dashboard' },
      {
        name: 'leave-dashboard',
        path: 'dashboard',
        component: LeaveDashboardPage,
        meta: { ...adminPrivateMeta, moduleKey: 'leave' },
      },
      {
        name: 'leave-request',
        path: 'request',
        component: LeaveRequestPage,
        meta: { ...adminPrivateMeta, moduleKey: 'leave' },
      },
      {
        name: 'leave-types',
        path: 'types',
        component: LeaveTypesPage,
        meta: { ...adminPrivateMeta, moduleKey: 'leave' },
      },
      {
        name: 'leave-approval',
        path: 'approval',
        component: LeaveApprovalPage,
        meta: { ...adminPrivateMeta, moduleKey: 'leave' },
      },
    ],
  },
];

export { leaveRoutes };
