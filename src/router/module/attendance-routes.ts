import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPrivateMeta } from '../app-type';

import AttendanceDashboardPage from '@/pages/Attendance/DashboardPage.vue';
import AttendanceListPage from '@/pages/Attendance/ListPage.vue';
import AttendanceShiftPage from '@/pages/Attendance/ShiftPage.vue';
import AttendanceOvertimePage from '@/pages/Attendance/OvertimePage.vue';

const attendanceRoutes: RouteRecordRaw[] = [
  {
    path: '/attendance',
    component: ModuleLayout,
    meta: { ...adminPrivateMeta, moduleKey: 'attendance' },
    children: [
      { path: '', redirect: '/attendance/dashboard' },
      {
        name: 'attendance-dashboard',
        path: 'dashboard',
        component: AttendanceDashboardPage,
        meta: { ...adminPrivateMeta, moduleKey: 'attendance' },
      },
      {
        name: 'attendance-list',
        path: 'list',
        component: AttendanceListPage,
        meta: { ...adminPrivateMeta, moduleKey: 'attendance' },
      },
      {
        name: 'attendance-shift',
        path: 'shift',
        component: AttendanceShiftPage,
        meta: { ...adminPrivateMeta, moduleKey: 'attendance' },
      },
      {
        name: 'attendance-overtime',
        path: 'overtime',
        component: AttendanceOvertimePage,
        meta: { ...adminPrivateMeta, moduleKey: 'attendance' },
      },
    ],
  },
];

export { attendanceRoutes };
