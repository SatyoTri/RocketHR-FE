/**
 * Central module configuration.
 * Each module defines its route prefix, display name, icon, and sidebar menu items.
 * This is the SINGLE SOURCE OF TRUTH — add a module here and it auto-wires
 * into the menu page, sidebar, and navbar without any other hardcoding.
 */

export interface ModuleMenuItem {
  label: string;
  icon: string;
  to: string;
}

export interface ModuleConfig {
  key: string; // unique key, matches route meta.moduleKey
  title: string; // displayed in menu card & navbar
  description: string; // displayed in menu card
  icon: string; // font-awesome class for menu card
  basePath: string; // e.g. '/employee'
  sidebar: ModuleMenuItem[];
}

export const MODULE_CONFIG: ModuleConfig[] = [
  {
    key: 'employee',
    title: 'Employee',
    description: 'Manage employee data',
    icon: 'fas fa-users',
    basePath: '/employee',
    sidebar: [
      {
        label: 'Dashboard',
        icon: 'fas fa-tachometer-alt',
        to: '/employee/dashboard',
      },
      { label: 'Employee List', icon: 'fas fa-list', to: '/employee/list' },
      // {
      //   label: 'Positions',
      //   icon: 'fas fa-briefcase',
      //   to: '/employee/positions',
      // },
      {
        label: 'Contracts',
        icon: 'fas fa-file-contract',
        to: '/employee/contracts',
      },
    ],
  },
  {
    key: 'settings',
    title: 'Settings',
    description: 'Role Based Access Control',
    icon: 'fas fa-cog',
    basePath: '/settings',
    sidebar: [
      {
        label: 'Role',
        icon: 'fas fa-user-tag',
        to: '/settings/role',
      },
      {
        label: 'Permission',
        icon: 'fas fa-key',
        to: '/settings/role-permission',
      },
      {
        label: 'User Role',
        icon: 'fas fa-user-shield',
        to: '/user-role/list',
      },
      {
        label: 'Menu Access',
        icon: 'fas fa-list-check',
        to: '/menu-access/list',
      },
      {
        label: 'Module',
        icon: 'fas fa-cubes',
        to: '/module/list',
      },
      {
        label: 'Audit Log',
        icon: 'fas fa-clipboard-list',
        to: '/audit-log/list',
      },
    ],
  },
  {
    key: 'attendance',
    title: 'Attendance',
    description: 'Employee attendance',
    icon: 'fas fa-calendar-check',
    basePath: '/attendance',
    sidebar: [
      {
        label: 'Dashboard',
        icon: 'fas fa-tachometer-alt',
        to: '/attendance/dashboard',
      },
      {
        label: 'Attendance',
        icon: 'fas fa-calendar-check',
        to: '/attendance/list',
      },
      { label: 'Shift', icon: 'fas fa-clock', to: '/attendance/shift' },
      {
        label: 'Overtime',
        icon: 'fas fa-business-time',
        to: '/attendance/overtime',
      },
    ],
  },
  {
    key: 'leave',
    title: 'Leave',
    description: 'Leave & permission',
    icon: 'fas fa-plane-departure',
    basePath: '/leave',
    sidebar: [
      {
        label: 'Dashboard',
        icon: 'fas fa-tachometer-alt',
        to: '/leave/dashboard',
      },
      {
        label: 'Leave Request',
        icon: 'fas fa-paper-plane',
        to: '/leave/request',
      },
      { label: 'Leave Type', icon: 'fas fa-tags', to: '/leave/types' },
      { label: 'Approval', icon: 'fas fa-check-circle', to: '/leave/approval' },
    ],
  },
  {
    key: 'recruitment',
    title: 'Recruitment',
    description: 'Recruitment process',
    icon: 'fas fa-user-plus',
    basePath: '/recruitment',
    sidebar: [
      {
        label: 'Dashboard',
        icon: 'fas fa-tachometer-alt',
        to: '/recruitment/dashboard',
      },
      {
        label: 'Job Openings',
        icon: 'fas fa-door-open',
        to: '/recruitment/jobs',
      },
      {
        label: 'Applicants',
        icon: 'fas fa-user-friends',
        to: '/recruitment/applicants',
      },
      {
        label: 'Interviews',
        icon: 'fas fa-comments',
        to: '/recruitment/interviews',
      },
    ],
  },
  {
    key: 'organization',
    title: 'Organization',
    description: 'Department & Position',
    icon: 'fas fa-sitemap',
    basePath: '/organization',
    sidebar: [
      {
        label: 'Dashboard',
        icon: 'fas fa-tachometer-alt',
        to: '/organization/dashboard',
      },
      {
        label: 'Departments',
        icon: 'fas fa-building',
        to: '/organization/departments',
      },
      {
        label: 'Positions',
        icon: 'fas fa-layer-group',
        to: '/organization/positions',
      },
      {
        label: 'Structure',
        icon: 'fas fa-sitemap',
        to: '/organization/structure',
      },
    ],
  },
  {
    key: 'payroll',
    title: 'Payroll',
    description: 'Salary management',
    icon: 'fas fa-money-bill-wave',
    basePath: '/payroll',
    sidebar: [
      {
        label: 'Dashboard',
        icon: 'fas fa-tachometer-alt',
        to: '/payroll/dashboard',
      },
      {
        label: 'Salary',
        icon: 'fas fa-hand-holding-usd',
        to: '/payroll/salary',
      },
      {
        label: 'Allowances',
        icon: 'fas fa-plus-circle',
        to: '/payroll/allowances',
      },
      {
        label: 'Deductions',
        icon: 'fas fa-minus-circle',
        to: '/payroll/deductions',
      },
      {
        label: 'Payslip',
        icon: 'fas fa-file-invoice-dollar',
        to: '/payroll/payslip',
      },
    ],
  },
  {
    key: 'performance',
    title: 'Performance',
    description: 'Employee performance',
    icon: 'fas fa-chart-line',
    basePath: '/performance',
    sidebar: [
      {
        label: 'Dashboard',
        icon: 'fas fa-tachometer-alt',
        to: '/performance/dashboard',
      },
      {
        label: 'Appraisals',
        icon: 'fas fa-star',
        to: '/performance/appraisals',
      },
      { label: 'Goals', icon: 'fas fa-bullseye', to: '/performance/goals' },
      {
        label: 'Reports',
        icon: 'fas fa-chart-bar',
        to: '/performance/reports',
      },
    ],
  },
  {
    key: 'training',
    title: 'Training',
    description: 'Training management',
    icon: 'fas fa-graduation-cap',
    basePath: '/training',
    sidebar: [
      {
        label: 'Dashboard',
        icon: 'fas fa-tachometer-alt',
        to: '/training/dashboard',
      },
      { label: 'Programs', icon: 'fas fa-book-open', to: '/training/programs' },
      {
        label: 'Participants',
        icon: 'fas fa-users',
        to: '/training/participants',
      },
      {
        label: 'Certificates',
        icon: 'fas fa-certificate',
        to: '/training/certificates',
      },
    ],
  },
];

/** Cari config module berdasarkan key */
export function getModuleByKey(key: string): ModuleConfig | undefined {
  return MODULE_CONFIG.find((m) => m.key === key);
}
