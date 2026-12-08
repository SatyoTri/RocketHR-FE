import type { ModuleConfig } from './types';

import {
  Network,
  Folder,
  Map,
  Pin,
  City,
  Coins,
  Building,
  MapPin,
  Globe,
  GitBranch,
  Timer,
  List,
  Page,
  MapXmark,
  BridgeSurface,
  LayoutLeft,
  BadgeCheck,
  MapPinMinus,
  Lamp,
  Clock,
  SettingsProfiles,
  ArrowRightCircle,
} from '@iconoir/vue';

export const positionModule: ModuleConfig = {
  key: 'position',
  title: 'Position',
  description: 'Manage Position data',
  icon: MapXmark,
  basePath: '/position',

  sidebar: [
    {
      label: 'Master Job Title',
      icon: BridgeSurface,
      to: '/position/job-title-group',

      children: [
        {
          label: 'Job Title Group',
          icon: LayoutLeft,
          to: '/position/job-title-group',
          permission: 'position.job-title-group.view',
        },
        {
          label: 'Job Family',
          icon: Folder,
          to: '/position/job-family',
          permission: 'position.job-family.view',
        },
        {
          label: 'Job Title',
          icon: BadgeCheck,
          to: '/position/job-title',
          permission: 'position.job-title.view',
        },
      ],
    },

    {
      label: 'Master Organization',
      icon: MapPinMinus,
      to: '/position/organization-group',

      children: [
        {
          label: 'Organization Group',
          icon: Network,
          to: '/position/organization-group',
          permission: 'position.organization-group.view',
        },
        {
          label: 'Tax Location',
          icon: MapPin,
          to: '/position/tax-location',
          permission: 'position.tax-location.view',
        },
        {
          label: 'Company',
          icon: City,
          to: '/position/company',
          permission: 'position.company.view',
        },
        {
          label: 'Cost Center',
          icon: Coins,
          to: '/position/cost-center',
          permission: 'position.cost-center.view',
        },
        {
          label: 'Organization',
          icon: Building,
          to: '/position/organization',
          permission: 'position.organization.view',
        },
        {
          label: 'Organization Structure',
          icon: Building,
          to: '/position/organization/structure',
          permission: 'position.organization.view',
        },
      ],
    },

    {
      label: 'Master Work Location',
      icon: Map,
      to: '/position/position-group',

      children: [
        {
          label: 'Position Group',
          icon: Lamp,
          to: '/position/position-group',
          permission: 'position.position-group.view',
        },
        {
          label: 'Group Location',
          icon: MapPin,
          to: '/position/group-location',
          permission: 'position.group-location.view',
        },
        {
          label: 'Attendance Group',
          icon: Clock,
          to: '/position/attendance-group',
          permission: 'position.attendance-group.view',
        },
        {
          label: 'Regional',
          icon: Globe,
          to: '/position/regional',
          permission: 'position.regional.view',
        },
        {
          label: 'Branch Class',
          icon: GitBranch,
          to: '/position/branch-class',
          permission: 'position.branch-class.view',
        },
        {
          label: 'SLA',
          icon: Timer,
          to: '/position/sla',
          permission: 'position.sla.view',
        },
        {
          label: 'Work Location',
          icon: Pin,
          to: '/position/work-location',
          permission: 'position.work-location.view',
        },
      ],
    },
    {
      label: 'MPP',
      icon: SettingsProfiles,
      to: '/position/',
      permission: 'position.mpp.view',
      children: [
        {
          label: 'MPP Master',
          icon: SettingsProfiles,
          to: '/position/mpp',
          permission: 'position.mpp.view',
        },
        {
          label: 'MPP Detail',
          icon: List,
          to: '/position/mpp-details',
          permission: 'position.mpp-detail.view',
        },
        {
          label: 'MPP Transaction',
          icon: ArrowRightCircle,
          to: '/position/mpp-transactions',
          permission: 'position.mpp-transaction.view',
        },
        {
          label: 'MPP Master Import',
          icon: Page,
          to: '/position/mpp-import',
          permission: 'position.mpp.view',
        },
      ],
    },

    {
      label: 'FKP Header',
      icon: Page,
      to: '/position/fkp-headers',
      permission: 'position.fkp-header.view',
    },
    {
      label: 'Position',
      icon: BadgeCheck,
      to: '/position/positions',
      permission: 'position.position.view',
    },
  ],
};
