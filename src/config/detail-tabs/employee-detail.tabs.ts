import type { DetailTabsConfig } from './types';

export const employeeDetailTabs: DetailTabsConfig = {
  key: 'employee',
  title: 'Employee',
  backRoute: '/employee/list',

  routeNames: {
    detail: 'employee-detail',
    edit: 'employee-edit',
    create: 'employee-create',
  },

  tabs: [
    {
      id: 'detail',
      label: 'Personal Info',
      route: 'employee-detail',
      icon: 'fas fa-user',
    },
    {
      id: 'education',
      label: 'Education',
      route: 'education-employee',
      icon: 'fas fa-graduation-cap',
    },
    {
      id: 'address',
      label: 'Address',
      route: 'employee-address',
      icon: 'fas fa-location-dot',
    },
  ],
};
