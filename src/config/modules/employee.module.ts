import type { ModuleConfig } from './types';

import {
  Group,
  GraduationCap,
  User,
  UserBag,
  Presentation,
  DocStar,
  HomeUser,
  StatsReport,
  Dashboard,
  UserBadgeCheck,
  CloudUpload,
} from '@iconoir/vue';

export const employeeModule: ModuleConfig = {
  key: 'employee',
  title: 'Personal',
  description: 'Manage personal data',
  icon: Dashboard,
  basePath: '/employee',

  sidebar: [
    {
      label: 'Dashboard',
      icon: StatsReport,
      to: '/employee/dashboard',
      permission: 'employee.employee-list.view',
    },
    {
      label: 'Personal List',
      icon: User,
      to: '/employee/list',
      permission: 'employee.employee-list.view',
    },
    {
      label: 'Onboarding Wizard',
      icon: UserBadgeCheck,
      to: '/employee/onboarding',
      permission: 'employee.employee-list.create',
    },
    {
      label: 'Bulk Onboarding',
      icon: CloudUpload,
      to: '/employee/bulk-onboarding',
      permission: 'employee.employee-list.create',
    },
    {
      label: 'Generate Employee',
      icon: UserBadgeCheck,
      to: '/employee/applicants/not-generated',
      permission: 'employee.employee-list.view',
    },
    {
      label: 'Education',
      icon: GraduationCap,
      to: '/employee/education',
      permission: 'employee.education.view',
    },
    {
      label: 'Address',
      icon: HomeUser,
      to: '/employee/address/',
      permission: 'employee.address.view',
    },
    {
      label: 'Family',
      icon: Group,
      to: '/employee/family/',
      permission: 'employee.family.view',
    },
    {
      label: 'Work Experience',
      icon: UserBag,
      to: '/employee/experience/',
      permission: 'employee.work-experience.view',
    },
    {
      label: 'Training',
      icon: Presentation,
      to: '/employee/training/',
      permission: 'employee.training.view',
    },
    {
      label: 'Certification',
      icon: DocStar,
      to: '/employee/certification/',
      permission: 'employee.certification.view',
    },
    {
      label: 'Bulk Update Personal',
      icon: CloudUpload,
      to: '/employee/import',
      permission: 'employee.employee-list.create',
    },
  ],
};
