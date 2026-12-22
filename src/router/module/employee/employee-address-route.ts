import { adminPermissionMeta } from '@/router/app-type';
import { RouteRecordRaw } from 'vue-router';

export const employeeAddressRoutes: RouteRecordRaw[] = [
  {
    name: 'address-list',
    path: 'address',
    component: () => import('@/pages/Employee/address/AddressListPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.address.view'),
      moduleKey: 'employee',
    },
  },
  {
    name: 'address-create',
    path: 'address/create',
    component: () => import('@/pages/Employee/address/AddressFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.address.create', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Address Create',
    },
  },
  {
    name: 'address-detail',
    path: 'address/:id',
    component: () => import('@/pages/Employee/address/AddressFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.address.view', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Address Detail',
    },
  },
  {
    name: 'address-edit',
    path: 'address/:id/edit',
    component: () => import('@/pages/Employee/address/AddressFormPage.vue'),
    meta: {
      ...adminPermissionMeta('employee.address.edit', 'detail'),
      moduleKey: 'employee',
      breadcrumb: 'Address Edit',
    },
  },
];
