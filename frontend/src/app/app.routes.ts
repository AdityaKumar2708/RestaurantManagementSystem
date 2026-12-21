import { Routes } from '@angular/router';

// Employee Components
import { Dashboard as EmployeeDashboard } from './pages/employee/dashboard/dashboard';
import { Items } from './pages/employee/items/items';
import { Orders } from './pages/employee/orders/orders';
import { Billing } from './pages/employee/billing/billing';
import { Tables } from './pages/employee/tables/tables';
import { Coupons } from './pages/employee/coupons/coupons';
import { Categories } from './pages/employee/categories/categories';
import { Settings as EmployeeSettings } from './pages/employee/settings/settings';
import { Hr as EmployeeHR } from './pages/employee/hr/hr';

// Admin Components
import { Dashboard as AdminDashboard } from './pages/admin/dashboard/dashboard';
import { Employees } from './pages/admin/employees/employees';
import { RolesPermissions } from './pages/admin/roles-permissions/roles-permissions';
import { HrManagement } from './pages/admin/hr-management/hr-management';
import { Settings as AdminSettings } from './pages/admin/settings/settings';

export const routes: Routes = [
  // Default Employee Dashboard
  {
    path: '',
    redirectTo: 'employee/dashboard',
    pathMatch: 'full',
  },

  // Employee / Counter Panel
  {
    path: 'employee/dashboard',
    component: EmployeeDashboard,
  },
  {
    path: 'employee/items',
    component: Items,
  },
  {
    path: 'employee/orders',
    component: Orders,
  },
  {
    path: 'employee/billing',
    component: Billing,
  },
  {
    path: 'employee/tables',
    component: Tables,
  },
  {
    path: 'employee/coupons',
    component: Coupons,
  },
  {
    path: 'employee/categories',
    component: Categories,
  },
  {
    path: 'employee/settings',
    component: EmployeeSettings,
  },
  {
    path: 'employee/hr',
    component: EmployeeHR,
  },

  // Admin Panel
  {
    path: 'admin/dashboard',
    component: AdminDashboard,
  },
  {
    path: 'admin/employees',
    component: Employees,
  },
  {
    path: 'admin/roles-permissions',
    component: RolesPermissions,
  },
  {
    path: 'admin/hr-management',
    component: HrManagement,
  },
  {
    path: 'admin/settings',
    component: AdminSettings,
  },

  // Unknown URL
  {
    path: '**',
    redirectTo: 'employee/dashboard',
  },
];
