import type { ModuleConfig } from './types';

export const positionModule: ModuleConfig = {
  key: 'position',
  title: 'Position',
  description: 'Manage Position data',
  icon: 'fas fa-users',
  basePath: '/position',
  sidebar: [
    {
      label: 'Master Job Title',
      icon: 'fas fa-tachometer-alt',
      to: '/position/job-title-group',
      children: [
        {
          label: 'Job Title Group',
          icon: 'fas fa-tachometer-alt',
          to: '/position/job-title-group',
          permission: 'position.job-title-group.view',
        },
        {
          label: 'Job Family',
          icon: 'fas fa-tachometer-alt',
          to: '/position/job-family',
          permission: 'position.job-family.view',
        },
        {
          label: 'Job Title',
          icon: 'fas fa-tachometer-alt',
          to: '/position/job-title',
          permission: 'position.job-title.view',
        },
      ],
    },
    {
      label: 'Master Organization',
      icon: 'fas fa-tachometer-alt',
      to: '/position/organization',
      children: [
        {
          label: 'Organization Group',
          icon: 'fas fa-tachometer-alt',
          to: '/position/organization-group',
          permission: 'position.job-title.view',
        },
      ],
    },
  ],
};
