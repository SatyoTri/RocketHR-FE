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
      permission: 'employee.employee-list.view',
    },
    {
      id: 'education',
      label: 'Education',
      route: 'education-employee',
      icon: 'fas fa-graduation-cap',
      permission: 'employee.education.view',
    },
    {
      id: 'address',
      label: 'Address',
      route: 'employee-address',
      icon: 'fas fa-location-dot',
      permission: 'employee.address.view',
    },
    {
      id: 'family',
      label: 'Family',
      route: 'employee-family',
      icon: 'fas fa-users',
      permission: 'employee.family.view',
    },
    {
      id: 'training',
      label: 'Training',
      route: 'employee-training',
      icon: 'fas fa-chalkboard-teacher',
      permission: 'employee.training.view',
    },
    {
      id: 'work-experience',
      label: 'Work Experience',
      route: 'employee-work-experience',
      icon: 'fas fa-briefcase',
      permission: 'employee.work-experience.view',
    },
    {
      id: 'certification',
      label: 'Certification',
      route: 'employee-certification',
      icon: 'fas fa-certificate',
      permission: 'employee.certification.view',
    },
    {
      id: 'documents',
      label: 'Documents',
      route: 'employee-documents',
      icon: 'fas fa-folder-open',
      permission: 'employee.employee-list.view',
    },
    {
      id: 'career-timeline',
      label: 'Career Timeline',
      route: 'employee-career-timeline',
      icon: 'fas fa-stream',
      permission: 'employee.employee-list.view',
    },
  ],
};
