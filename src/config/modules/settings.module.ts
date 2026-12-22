import type { ModuleConfig } from './types';

import {
  Settings,
  NumberedListLeft,
  Percentage,
  UserBadgeCheck,
  UserScan,
  ControlSlider,
} from '@iconoir/vue';

export const settingsModule: ModuleConfig = {
  key: 'settings',
  title: 'Settings',
  description: 'Role Based Access Control',
  icon: Settings,
  basePath: '/settings',

  sidebar: [
    {
      label: 'Role',
      icon: UserBadgeCheck,
      to: '/settings/role',
      permission: 'settings.role-list.view',
    },
    {
      label: 'User Role',
      icon: UserScan,
      to: '/settings/user-role',
      permission: 'settings.user-role-list.view',
    },
    {
      label: 'Data Scope (RLS)',
      icon: ControlSlider,
      to: '/settings/data-scope',
      permission: 'security:data-scope:read',
    },
    {
      label: 'Letter Number Sequence',
      icon: NumberedListLeft,
      to: '/settings/letter-sequence-number',
      permission: 'settings.letter-sequence-number.view',
    },
    {
      label: 'Setting',
      icon: ControlSlider,
      to: '/settings/setting-list',
      permission: 'settings.setting.view',
    },
    {
      label: 'Tax Percentage',
      icon: Percentage,
      to: '/settings/tax-percentage',
      permission: 'settings.tax-percentage.view',
    },
  ],
};
