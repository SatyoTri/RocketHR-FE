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
          icon: 'fas fa-folder-tree',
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
      icon: 'fas fa-sitemap',
      to: '/position/organization-group',
      children: [
        {
          label: 'Organization Group',
          icon: 'fas fa-network-wired',
          to: '/position/organization-group',
          permission: 'position.organization-group.view',
        },
        {
          label: 'Tax Location',
          icon: 'fas fa-location-dot',
          to: '/position/tax-location',
          permission: 'position.tax-location.view',
        },
        {
          label: 'Company',
          icon: 'fas fa-city',
          to: '/position/company',
          permission: 'position.company.view',
        },
        {
          label: 'Cost Center',
          icon: 'fas fa-coins',
          to: '/position/cost-center',
          permission: 'position.cost-center.view',
        },
        {
          label: 'Organization',
          icon: 'fas fa-building',
          to: '/position/organization',
          permission: 'position.organization.view',
        },
      ],
    },
    {
      label: 'Master Work Location',
      icon: 'fas fa-map-marked-alt',
      to: '/position/position-group',
      children: [
        {
          label: 'Position Group',
          icon: 'fas fa-layer-group',
          to: '/position/position-group',
          permission: 'position.position-group.view',
        },
        {
          label: 'Group Location',
          icon: 'fas fa-map-marker-alt',
          to: '/position/group-location',
          permission: 'position.group-location.view',
        },
        {
          label: 'Attendance Group',
          icon: 'fas fa-user-clock',
          to: '/position/attendance-group',
          permission: 'position.attendance-group.view',
        },
        {
          label: 'Regional',
          icon: 'fas fa-globe-asia',
          to: '/position/regional',
          permission: 'position.regional.view',
        },
        {
          label: 'Branch Class',
          icon: 'fas fa-code-branch',
          to: '/position/branch-class',
          permission: 'position.branch-class.view',
        },
        {
          label: 'SLA',
          icon: 'fas fa-stopwatch',
          to: '/position/sla',
          permission: 'position.sla.view',
        },
        {
          label: 'Work Location',
          icon: 'fas fa-map-pin',
          to: '/position/work-location',
          permission: 'position.work-location.view',
        },
      ],
    },
    {
      label: 'MPP',
      icon: 'fas fa-users-cog',
      to: '/position/mpp',
      permission: 'position.mpp.view',
    },
    {
      label: 'MPP Detail',
      icon: 'fas fa-list-alt',
      to: '/position/mpp-details',
      permission: 'position.mpp-detail.view',
    },
    {
      label: 'MPP Transaction',
      icon: 'fas fa-exchange-alt',
      to: '/position/mpp-transactions',
      permission: 'position.mpp-transaction.view',
    },
    {
      label: 'FKP Header',
      icon: 'fas fa-file-alt',
      to: '/position/fkp-headers',
      permission: 'position.fkp-header.view',
    },
    {
      label: 'Position',
      icon: 'fas fa-user-tag',
      to: '/position/positions',
      permission: 'position.position.view',
    },
  ],
};
