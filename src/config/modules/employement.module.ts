import type { ModuleConfig } from './types';

import {
  TaskList,
  Cash,
  Calendar,
  UserBadgeCheck,
  UserPlus,
  ArrowRight,
  SettingsProfiles,
  ListSelect,
  ClipboardCheck,
  Community,
  JournalPage,
  GitPullRequest,
} from '@iconoir/vue';

export const employmentModule: ModuleConfig = {
  key: 'employment',
  title: 'Employment',
  description: 'Manage employment data',
  icon: UserBadgeCheck,
  basePath: '/employment',
  // permission: 'employee.employee-list.view',

  sidebar: [
    {
      label: 'Employment',
      icon: Community,
      to: '/employment/employment-list',
      permission: 'employment.employment.view',
    },
    {
      label: 'Assignment',
      icon: ClipboardCheck,
      to: '/employment/assignment',
      permission: 'employment.assignment.view',
    },
    {
      label: 'Interface',
      icon: JournalPage,
      to: '/employment/interfaces',
      permission: 'employment.interface.view',
    },
    {
      label: 'Assignment Request',
      icon: GitPullRequest,
      to: '/employment/assignment-request',
      permission: 'employment.assignment-request.view',
    },
    {
      label: 'Form Surat',
      icon: ListSelect,
      to: '/employment/letter-form',
      permission: 'employment.assignment-request.view',
    },
  ],
};
