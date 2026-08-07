import type { ModuleConfig } from './types';

export const positionModule: ModuleConfig = {
  key: 'position',
  title: 'Position',
  description: 'Manage Position data',
  icon: 'fas fa-sitemap',
  basePath: '/position',
  sidebar: [
    {
      label: 'Master Job Title',
      icon: 'fas fa-briefcase',
      to: '/position/job-title-group',
      children: [
        {
          label: 'Job Title Group',
          icon: 'fas fa-layer-group',
          to: '/position/job-title-group',
          permission: 'position.job-title-group.view',
        },
        {
          label: 'Job Family',
          icon: 'fas fa-project-diagram',
          to: '/position/job-family',
          permission: 'position.job-family.view',
        },
        {
          label: 'Job Title',
          icon: 'fas fa-id-badge',
          to: '/position/job-title',
          permission: 'position.job-title.view',
        },
      ],
    },
    {
      label: 'Master Organization',
      icon: 'fas fa-building',
      to: '/position/organization-group',
      children: [
        {
          label: 'Organization Group',
          icon: 'fas fa-sitemap',
          to: '/position/organization-group',
          permission: 'position.organization-group.view',
        },
        {
          label: 'Organization',
          icon: 'fas fa-building',
          to: '/position/organization',
          permission: 'position.organization.view',
        },
        {
          label: 'Tax Location',
          icon: 'fas fa-building',
          to: '/position/tax-location',
          permission: 'position.organization.view',
        },
        {
          label: 'Company',
          icon: 'fas fa-building',
          to: '/position/company',
          permission: 'position.company.view',
        },
      ],
    },
  ],
};
