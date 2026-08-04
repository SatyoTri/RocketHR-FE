import type { ModuleConfig } from './types';

export const employeeModule: ModuleConfig = {
  key: 'employee',
  title: 'Employee',
  description: 'Manage employee data',
  icon: 'fas fa-users',
  basePath: '/employee',
  // permission: 'employee.employee-list.view',
  sidebar: [
    {
      label: 'Dashboard',
      icon: 'fas fa-tachometer-alt',
      to: '/employee/dashboard',
      permission: 'employee.employee-list.view',
    },
    {
      label: 'Employee',
      icon: 'fas fa-list',
      to: '/employee/list',
      permission: 'employee.employee-list.view',
    },
    {
      label: 'Education',
      icon: 'fas fa-graduation-cap',
      to: '/employee/education/',
      permission: 'employee.education.view',
    },
    {
      label: 'Address',
      icon: 'fas fa-address-book',
      to: '/employee/address/',
      permission: 'employee.address.view',
    },
    {
      label: 'Family',
      icon: 'fas fa-house-user',
      to: '/employee/family/',
      permission: 'employee.family.view',
      // children: [
      //   {
      //     label: 'Family',
      //     icon: 'fas fa-house-user',
      //     to: '/employee/family/',
      //     permission: 'employee.employee-list.view',
      //   },
      // ],
    },
    {
      label: 'Work Experience',
      icon: 'fas  fa-briefcase',
      to: '/employee/experience/',
      permission: 'employee.work-experience.view',
    },
    {
      label: 'Training',
      icon: 'fas  fa-chalkboard-teacher',
      to: '/employee/training/',
      permission: 'employee.training.view',
    },
    {
      label: 'Certification',
      icon: 'fas fa-certificate',
      to: '/employee/certification/',
      permission: 'employee.training.view',
    },
  ],
};
