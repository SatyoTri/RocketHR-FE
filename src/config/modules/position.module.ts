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
      icon: 'fas fa-sitemap',
      to: '/position/organization-group',
      children: [
        {
          label: 'Position Group',
          icon: 'fas fa-network-wired',
          to: '/position/position-group',
          permission: 'position.position-group.view',
        },
        {
          label: 'Group Location',
          icon: 'fas fa-network-wired',
          to: '/position/group-location',
          permission: 'position.group-location.view',
        },
        {
          label: 'Attendance Group',
          icon: 'fas fa-network-wired',
          to: '/position/attendance-group',
          permission: 'position.attendance-group.view',
        },
        {
          label: 'Regional',
          icon: 'fas fa-network-wired',
          to: '/position/regional',
          permission: 'position.regional.view',
        },
        {
          label: 'Branch Class',
          icon: 'fas fa-network-wired',
          to: '/position/branch-class',
          permission: 'position.branch-class.view',
        },
        {
          label: 'SLA',
          icon: 'fas fa-network-wired',
          to: '/position/sla',
          permission: 'position.sla.view',
        },
        {
          label: 'Work Location',
          icon: 'fas fa-network-wired',
          to: '/position/work-location',
          permission: 'position.work-location.view',
        },
      ],
    },
    {
      label: 'MPP',
      icon: 'fas fa-network-wired',
      to: '/position/mpp',
      permission: 'position.mpp.view',
    },
    {
      label: 'MPP Detail',
      icon: 'fas fa-network-wired',
      to: '/position/mpp-details',
      permission: 'position.mpp-detail.view',
    },
    {
      label: 'MPP Transaction',
      icon: 'fas fa-network-wired',
      to: '/position/mpp-transactions',
      permission: 'position.mpp-transaction.view',
    },
    {
      label: 'FKP Header',
      icon: 'fas fa-network-wired',
      to: '/position/fkp-headers',
      permission: 'position.fkp-header.view',
    },
    {
      label: 'Position',
      icon: 'fas fa-network-wired',
      to: '/position/positions',
      permission: 'position.position.view',
    },
  ],
};
