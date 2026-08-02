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
    {
      id: 'certification',
      label: 'Certification',
      route: 'employee-certification',
      icon: 'fas fa-certificate',
    },
    {
      id: 'family',
      label: 'Family',
      route: 'employee-family',
      icon: 'fas fa-users',
    },
    {
      id: 'training',
      label: 'Training',
      route: 'employee-training',
      icon: 'fas fa-chalkboard-teacher',
    },
    {
      id: 'work-experience',
      label: 'Work Experience',
      route: 'employee-work-experience',
      icon: 'fas fa-briefcase',
    },
  ],
};
