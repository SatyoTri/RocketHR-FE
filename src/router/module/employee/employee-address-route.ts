import { adminPermissionMeta } from '@/router/app-type';
import { RouteRecordRaw } from 'vue-router';

export const employeeAddressRoutes: RouteRecordRaw[] = [
  {
    name: 'address-list',
    path: 'address',
    component: () => import('@/pages/employee/address/AddressListPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.address.view'),
      moduleKey: 'employee',
    },
  },
  {
    name: 'address-create',
    path: 'address/create',
    component: () => import('@/pages/employee/address/AddressFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.address.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Address Create',
    },
  },
  {
    name: 'address-detail',
    path: 'address/:id',
    component: () => import('@/pages/employee/address/AddressFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.address.view', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Address Detail',
    },
  },
  {
    name: 'address-edit',
    path: 'address/:id/edit',
    component: () => import('@/pages/employee/address/AddressFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.address.edit', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Address Edit',
    },
  },
  {
    name: 'employee-address-create',
    path: 'address/:id/create',
    component: () =>
      import('@/pages/employee/address/EmployeeAdressFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.address.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Address Create',
    },
  },
];
