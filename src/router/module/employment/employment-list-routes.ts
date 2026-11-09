import { RouteRecordRaw } from 'vue-router';
import { adminPermissionMeta, adminPrivateMeta } from '@/router/app-type';

export const employementListRoutes: RouteRecordRaw[] = [
  {
    name: 'employment',
    path: 'employment-list',
    component: () => import('@/pages/employment/EmploymentPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.employment.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
  },
  {
    name: 'employment-create',
    path: 'employment-list/create',
    component: () => import('@/pages/employment/EmploymentFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.employment.create', 'detail'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
      breadcrumb: 'Create Employment',
    },
  },
  {
    name: 'employment-assignment-create',
    path: ':id/assignment/create',
    component: () =>
      import('@/pages/employment/assignment/AssignmentFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.assignment.create', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Assignment Create',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        { label: 'Employment Assignment', routeName: 'employment-assignment' },
      ],
    },
  },
  {
    name: 'employment-assignment-detail',
    path: ':id/assignment/:assignmentId',
    component: () =>
      import('@/pages/employment/assignment/AssignmentFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.assignment.view', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Assignment Detail',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        { label: 'Employment Assignment', routeName: 'employment-assignment' },
      ],
    },
  },
  {
    name: 'employment-assignment-edit',
    path: ':id/assignment/:assignmentId/edit',
    component: () =>
      import('@/pages/employment/assignment/AssignmentFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.assignment.edit', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Assignment Edit',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        { label: 'Employment Assignment', routeName: 'employment-assignment' },
      ],
    },
  },
  {
    name: 'employment-employee-payroll-create',
    path: ':id/employee-payroll/create',
    component: () =>
      import(
        '@/pages/employment/employee-payroll/EmployeePayrollFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.employee-payroll.create', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Employee Payroll Create',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        { label: 'Employee Payroll', routeName: 'employment-employee-payroll' },
      ],
    },
  },
  {
    name: 'employment-employee-payroll-edit',
    path: ':id/employee-payroll/:employeePayrollId/edit',
    component: () =>
      import(
        '@/pages/employment/employee-payroll/EmployeePayrollFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.employee-payroll.edit', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Employee Payroll Edit',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        { label: 'Employee Payroll', routeName: 'employment-employee-payroll' },
      ],
    },
  },
  {
    name: 'employment-employee-payroll-detail',
    path: ':id/employee-payroll/:employeePayrollId',
    component: () =>
      import(
        '@/pages/employment/employee-payroll/EmployeePayrollFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.employee-payroll.view', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Employee Payroll Detail',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        { label: 'Employee Payroll', routeName: 'employment-employee-payroll' },
      ],
    },
  },
  {
    name: 'employment-year-to-date-header-create',
    path: ':id/year-to-date-header/create',
    component: () =>
      import(
        '@/pages/employment/year-to-date-header/YearToDateHeaderFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.year-to-date-header.create', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Year-to-Date Header Create',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        {
          label: 'Year-to-Date Header',
          routeName: 'employment-year-to-date-header',
        },
      ],
    },
  },
  {
    name: 'employment-year-to-date-header-edit',
    path: ':id/year-to-date-header/:yearToDateHeaderId/edit',
    component: () =>
      import(
        '@/pages/employment/year-to-date-header/YearToDateHeaderFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.year-to-date-header.edit', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Year-to-Date Header Edit',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        {
          label: 'Year-to-Date Header',
          routeName: 'employment-year-to-date-header',
        },
      ],
    },
  },
  {
    name: 'employment-year-to-date-header-detail',
    path: ':id/year-to-date-header/:yearToDateHeaderId',
    component: () =>
      import(
        '@/pages/employment/year-to-date-header/YearToDateHeaderFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.year-to-date-header.view', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Year-to-Date Header Detail',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        {
          label: 'Year-to-Date Header',
          routeName: 'employment-year-to-date-header',
        },
      ],
    },
  },
  {
    name: 'employment-month-to-date-header-create',
    path: ':id/month-to-date-header/create',
    component: () =>
      import(
        '@/pages/employment/month-to-date-header/MonthToDateHeaderFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.month-to-date-header.create', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Month-to-Date Header Create',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        {
          label: 'Month-to-Date Header',
          routeName: 'employment-month-to-date-header',
        },
      ],
    },
  },
  {
    name: 'employment-month-to-date-header-edit',
    path: ':id/month-to-date-header/:monthToDateHeaderId/edit',
    component: () =>
      import(
        '@/pages/employment/month-to-date-header/MonthToDateHeaderFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.month-to-date-header.edit', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Month-to-Date Header Edit',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        {
          label: 'Month-to-Date Header',
          routeName: 'employment-month-to-date-header',
        },
      ],
    },
  },
  {
    name: 'employment-month-to-date-header-detail',
    path: ':id/month-to-date-header/:monthToDateHeaderId',
    component: () =>
      import(
        '@/pages/employment/month-to-date-header/MonthToDateHeaderFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.month-to-date-header.view', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Month-to-Date Header Detail',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        {
          label: 'Month-to-Date Header',
          routeName: 'employment-month-to-date-header',
        },
      ],
    },
  },
  {
    name: 'employment-employee-element-create',
    path: ':id/employee-element/create',
    component: () =>
      import(
        '@/pages/employment/employee-element/EmployeeElementFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.employee-element.create', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Employee Element Create',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        {
          label: 'Employee Element',
          routeName: 'employment-employee-element',
        },
      ],
    },
  },
  {
    name: 'employment-employee-element-edit',
    path: ':id/employee-element/:employeeElementId/edit',
    component: () =>
      import(
        '@/pages/employment/employee-element/EmployeeElementFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.employee-element.edit', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Employee Element Edit',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        {
          label: 'Employee Element',
          routeName: 'employment-employee-element',
        },
      ],
    },
  },
  {
    name: 'employment-employee-element-detail',
    path: ':id/employee-element/:employeeElementId',
    component: () =>
      import(
        '@/pages/employment/employee-element/EmployeeElementFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('employment.employee-element.view', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Employee Element Detail',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        {
          label: 'Employee Element',
          routeName: 'employment-employee-element',
        },
      ],
    },
  },
  {
    name: 'employment-interface-create',
    path: ':id/interface/create',
    component: () =>
      import('@/pages/employment/interface/InterfaceFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.interface.create', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Interface Create',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        { label: 'Interface', routeName: 'employment-interface' },
      ],
    },
  },
  {
    name: 'employment-interface-edit',
    path: ':id/interface/:interfaceId/edit',
    component: () =>
      import('@/pages/employment/interface/InterfaceFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.interface.edit', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Interface Edit',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        { label: 'Interface', routeName: 'employment-interface' },
      ],
    },
  },
  {
    name: 'employment-interface-detail',
    path: ':id/interface/:interfaceId',
    component: () =>
      import('@/pages/employment/interface/InterfaceFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.interface.view', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Interface Detail',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        { label: 'Interface', routeName: 'employment-interface' },
      ],
    },
  },
  {
    name: 'employment-severance-create',
    path: ':id/severance/create',
    component: () =>
      import('@/pages/employment/severance/SeveranceFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.severance.create', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Severance Create',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        { label: 'Severance', routeName: 'employment-severance' },
      ],
    },
  },
  {
    name: 'employment-severance-edit',
    path: ':id/severance/:severanceId/edit',
    component: () =>
      import('@/pages/employment/severance/SeveranceFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.severance.edit', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Severance Edit',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        { label: 'Severance', routeName: 'employment-severance' },
      ],
    },
  },
  {
    name: 'employment-severance-detail',
    path: ':id/severance/:severanceId',
    component: () =>
      import('@/pages/employment/severance/SeveranceFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employment.severance.view', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Severance Detail',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        { label: 'Severance', routeName: 'employment-severance' },
      ],
    },
  },
  {
    name: 'employment-employee-discipline-create',
    path: ':id/discipline/create',
    component: () =>
      import(
        '@/pages/company/discipline/EmployeeDisciplineFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('company.employee-discipline.create', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Employee Discipline Create',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        { label: 'Discipline', routeName: 'employment-discipline' },
      ],
    },
  },
  {
    name: 'employment-employee-discipline-edit',
    path: ':id/discipline/:employeeDisciplineId/edit',
    component: () =>
      import(
        '@/pages/company/discipline/EmployeeDisciplineFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('company.employee-discipline.edit', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Employee Discipline Edit',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        { label: 'Discipline', routeName: 'employment-discipline' },
      ],
    },
  },
  {
    name: 'employment-employee-discipline-detail',
    path: ':id/discipline/:employeeDisciplineId',
    component: () =>
      import(
        '@/pages/company/discipline/EmployeeDisciplineFormPage.vue'
      ),
    meta: {
      ...adminPermissionMeta('company.employee-discipline.view', 'detail'),
      moduleKey: 'employment',
      breadcrumb: 'Employee Discipline Detail',
      breadcrumbParents: [
        { label: 'Employment Detail', routeName: 'employment-detail' },
        { label: 'Discipline', routeName: 'employment-discipline' },
      ],
    },
  },
  {
    name: 'employment-detail-layout',
    path: 'employment-list/:id',
    component: () => import('@/pages/employment/EmploymentTabs.vue'),
    meta: {
      ...adminPermissionMeta('employment.employment.view'),
      ...adminPrivateMeta,
      moduleKey: 'employment',
    },
    children: [
      {
        name: 'employment-detail',
        path: '',
        component: () => import('@/pages/employment/EmploymentFormPage.vue'),
        meta: {
          ...adminPermissionMeta('employment.employment.view', 'detail'),
          moduleKey: 'employment',
          breadcrumb: 'Employment Detail',
        },
      },
      {
        name: 'employment-edit',
        path: 'edit',
        component: () => import('@/pages/employment/EmploymentFormPage.vue'),
        meta: {
          ...adminPermissionMeta('employment.employment.edit', 'detail'),
          moduleKey: 'employment',
          breadcrumb: 'Edit Employment',
        },
      },
      {
        name: 'employment-assignment',
        path: 'assignment',
        component: () =>
          import('@/pages/employment/assignment/EmploymentAssigmentPage.vue'),
        meta: {
          ...adminPermissionMeta('employment.assignment.view', 'detail'),
          moduleKey: 'employment',
          breadcrumb: 'Employment Assignment',
          breadcrumbParents: [
            { label: 'Employment Detail', routeName: 'employment-detail' },
          ],
        },
      },
      {
        name: 'employment-employee-payroll',
        path: 'employee-payroll',
        component: () =>
          import(
            '@/pages/employment/employee-payroll/EmploymentEmployeePayrollPage.vue'
          ),
        meta: {
          ...adminPermissionMeta('employment.employee-payroll.view', 'detail'),
          moduleKey: 'employment',
          breadcrumb: 'Employee Payroll',
          breadcrumbParents: [
            { label: 'Employment Detail', routeName: 'employment-detail' },
          ],
        },
      },
      {
        name: 'employment-year-to-date-header',
        path: 'year-to-date-header',
        component: () =>
          import(
            '@/pages/employment/year-to-date-header/EmploymentYearToDateHeaderPage.vue'
          ),
        meta: {
          ...adminPermissionMeta(
            'employment.year-to-date-header.view',
            'detail'
          ),
          moduleKey: 'employment',
          breadcrumb: 'Year-to-Date Header',
          breadcrumbParents: [
            { label: 'Employment Detail', routeName: 'employment-detail' },
          ],
        },
      },
      {
        name: 'employment-month-to-date-header',
        path: 'month-to-date-header',
        component: () =>
          import(
            '@/pages/employment/month-to-date-header/EmploymentMonthToDateHeaderPage.vue'
          ),
        meta: {
          ...adminPermissionMeta(
            'employment.month-to-date-header.view',
            'detail'
          ),
          moduleKey: 'employment',
          breadcrumb: 'Month-to-Date Header',
          breadcrumbParents: [
            { label: 'Employment Detail', routeName: 'employment-detail' },
          ],
        },
      },
      {
        name: 'employment-employee-element',
        path: 'employee-element',
        component: () =>
          import(
            '@/pages/employment/employee-element/EmploymentEmployeeElementPage.vue'
          ),
        meta: {
          ...adminPermissionMeta('employment.employee-element.view', 'detail'),
          moduleKey: 'employment',
          breadcrumb: 'Employee Element',
          breadcrumbParents: [
            { label: 'Employment Detail', routeName: 'employment-detail' },
          ],
        },
      },
      {
        name: 'employment-interface',
        path: 'interface',
        component: () =>
          import('@/pages/employment/interface/EmploymentInterfacePage.vue'),
        meta: {
          ...adminPermissionMeta('employment.interface.view', 'detail'),
          moduleKey: 'employment',
          breadcrumb: 'Interface',
          breadcrumbParents: [
            { label: 'Employment Detail', routeName: 'employment-detail' },
          ],
        },
      },
      {
        name: 'employment-severance',
        path: 'severance',
        component: () =>
          import('@/pages/employment/severance/EmploymentSeverancePage.vue'),
        meta: {
          ...adminPermissionMeta('employment.severance.view', 'detail'),
          moduleKey: 'employment',
          breadcrumb: 'Severance',
          breadcrumbParents: [
            { label: 'Employment Detail', routeName: 'employment-detail' },
          ],
        },
      },
      {
        name: 'employment-discipline',
        path: 'discipline',
        component: () =>
          import(
            '@/pages/company/discipline/EmploymentEmployeeDisciplinePage.vue'
          ),
        meta: {
          ...adminPermissionMeta('company.employee-discipline.view', 'detail'),
          moduleKey: 'employment',
          breadcrumb: 'Discipline',
          breadcrumbParents: [
            { label: 'Employment Detail', routeName: 'employment-detail' },
          ],
        },
      },
    ],
  },
];
