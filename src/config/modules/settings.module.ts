import type { ModuleConfig } from './types';

export const settingsModule: ModuleConfig = {
  key: 'settings',
  title: 'Settings',
  description: 'Role Based Access Control',
  icon: 'fas fa-cog',
  basePath: '/settings',
  // permission: 'settings.role-list.view',
  sidebar: [
    {
      label: 'Role',
      icon: 'fas fa-user-tag',
      to: '/settings/role',
      permission: 'settings.role-list.view',
    },
    {
      label: 'User Role',
      icon: 'fas fa-user-shield',
      to: '/settings/user-role',
      permission: 'settings.user-role-list.view',
    },
    {
      label: 'Letter Number Sequence ',
      icon: 'fas fa-user-shield',
      to: '/settings/letter-sequence-number',
      permission: 'settings.letter-sequence-number.view',
    },
    {
      label: 'Setting ',
      icon: 'fas fa-user-shield',
      to: '/settings/setting-list',
      permission: 'settings.setting.view',
    },
    {
      label: 'Tax Percentage ',
      icon: 'fas fa-user-shield',
      to: '/settings/tax-percentage',
      permission: 'settings.tax-percentage.view',
    },
  ],
};
