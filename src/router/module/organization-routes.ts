import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPrivateMeta } from '../app-type';

import OrganizationDashboardPage from '@/pages/Organization/DashboardPage.vue';
import OrganizationDepartmentsPage from '@/pages/Organization/DepartmentsPage.vue';
import OrganizationPositionsPage from '@/pages/Organization/PositionsPage.vue';
import OrganizationStructurePage from '@/pages/Organization/StructurePage.vue';

const organizationRoutes: RouteRecordRaw[] = [
  {
    path: '/organization',
    component: ModuleLayout,
    meta: { ...adminPrivateMeta, moduleKey: 'organization' },
    children: [
      { path: '', redirect: '/organization/dashboard' },
      {
        name: 'organization-dashboard',
        path: 'dashboard',
        component: OrganizationDashboardPage,
        meta: { ...adminPrivateMeta, moduleKey: 'organization' },
      },
      {
        name: 'organization-departments',
        path: 'departments',
        component: OrganizationDepartmentsPage,
        meta: { ...adminPrivateMeta, moduleKey: 'organization' },
      },
      {
        name: 'organization-positions',
        path: 'positions',
        component: OrganizationPositionsPage,
        meta: { ...adminPrivateMeta, moduleKey: 'organization' },
      },
      {
        name: 'organization-structure',
        path: 'structure',
        component: OrganizationStructurePage,
        meta: { ...adminPrivateMeta, moduleKey: 'organization' },
      },
    ],
  },
];

export { organizationRoutes };
