import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ModulePermission {
  name: string;
  description: string;
  view: boolean;
  add: boolean;
  edit: boolean;
  delete: boolean;
}

interface EmployeeAccess {
  id: string;
  name: string;
  email: string;
  position: string;
  status: 'Active' | 'Inactive';
  initials: string;
  permissions: ModulePermission[];
}

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-roles-permissions',
  styleUrl: './roles-permissions.scss',
  templateUrl: './roles-permissions.html',
})
export class RolesPermissions {
  searchText = '';
  selectedRole = 'All';
  selectedStatus = 'All';

  selectedEmployee: EmployeeAccess | null = null;

  roles = [
    'Admin',
    'Manager',
    'Restaurant Manager',
    'Cashier',
    'Reception Staff',
    'Kitchen Staff',
    'Service Staff',
  ];

  modules = [
    { name: 'Dashboard', description: 'Restaurant overview and statistics' },
    { name: 'Orders', description: 'Restaurant order management' },
    { name: 'Billing / POS', description: 'Billing and payment operations' },
    { name: 'Tables', description: 'Restaurant table management' },
    { name: 'Items', description: 'Menu item management' },
    { name: 'Categories', description: 'Menu category management' },
    { name: 'Coupons / Discounts', description: 'Discount and coupon management' },
    { name: 'Employees', description: 'Employee directory and profiles' },
    { name: 'HR Management', description: 'Employee HR and leave management' },
    { name: 'Attendance', description: 'Employee attendance records' },
    { name: 'Reports', description: 'Business and staff reports' },
    { name: 'Roles & Permissions', description: 'Access control management' },
    { name: 'Settings', description: 'Restaurant system configuration' },
  ];

  employees: EmployeeAccess[] = [
    this.createEmployee(
      'EMP001',
      'Rahul Sharma',
      'rahul@restaurant.com',
      'Restaurant Manager',
      'Active',
      'RS',
      [
        'Dashboard',
        'Orders',
        'Billing / POS',
        'Tables',
        'Items',
        'Categories',
        'Coupons / Discounts',
        'Employees',
        'HR Management',
        'Attendance',
        'Reports',
      ],
    ),

    this.createEmployee(
      'EMP002',
      'Priya Verma',
      'priya@restaurant.com',
      'Cashier',
      'Active',
      'PV',
      ['Dashboard', 'Orders', 'Billing / POS', 'Tables'],
    ),

    this.createEmployee(
      'EMP003',
      'Amit Kumar',
      'amit@restaurant.com',
      'Kitchen Staff',
      'Inactive',
      'AK',
      ['Dashboard', 'Orders', 'Items'],
    ),

    this.createEmployee(
      'EMP004',
      'Neha Singh',
      'neha@restaurant.com',
      'Service Staff',
      'Active',
      'NS',
      ['Dashboard', 'Orders', 'Tables'],
    ),

    this.createEmployee(
      'EMP005',
      'Rohit Verma',
      'rohit@restaurant.com',
      'Manager',
      'Active',
      'RV',
      [
        'Dashboard',
        'Orders',
        'Billing / POS',
        'Tables',
        'Items',
        'Categories',
        'Employees',
        'Attendance',
        'Reports',
      ],
    ),

    this.createEmployee(
      'EMP006',
      'Anjali Sharma',
      'anjali@restaurant.com',
      'Reception Staff',
      'Active',
      'AS',
      ['Dashboard', 'Orders', 'Tables', 'Employees'],
    ),
  ];

  get filteredEmployees(): EmployeeAccess[] {
    const search = this.searchText.toLowerCase().trim();

    return this.employees.filter((employee) => {
      const matchesSearch =
        employee.name.toLowerCase().includes(search) ||
        employee.id.toLowerCase().includes(search) ||
        employee.email.toLowerCase().includes(search);

      const matchesRole = this.selectedRole === 'All' || employee.position === this.selectedRole;

      const matchesStatus =
        this.selectedStatus === 'All' || employee.status === this.selectedStatus;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }

  get activeCount(): number {
    return this.employees.filter((e) => e.status === 'Active').length;
  }

  get inactiveCount(): number {
    return this.employees.filter((e) => e.status === 'Inactive').length;
  }

  get totalPermissions(): number {
    return (
      this.selectedEmployee?.permissions.filter((p) => p.view || p.add || p.edit || p.delete)
        .length ?? 0
    );
  }

  createEmployee(
    id: string,
    name: string,
    email: string,
    position: string,
    status: 'Active' | 'Inactive',
    initials: string,
    allowedModules: string[],
  ): EmployeeAccess {
    return {
      id,
      name,
      email,
      position,
      status,
      initials,
      permissions: this.modules.map((module) => ({
        name: module.name,
        description: module.description,
        view: allowedModules.includes(module.name),
        add: false,
        edit: false,
        delete: false,
      })),
    };
  }

  selectEmployee(employee: EmployeeAccess) {
    this.selectedEmployee = employee;
  }

  backToEmployees() {
    this.selectedEmployee = null;
  }

  togglePermission(
    permission: ModulePermission,
    type: 'view' | 'add' | 'edit' | 'delete',
    checked: boolean,
  ) {
    permission[type] = checked;

    // Any modification permission also requires viewing the module.
    if (type !== 'view' && checked) {
      permission.view = true;
    }

    // View cannot be disabled if another permission is still enabled.
    if (type === 'view' && !checked) {
      permission.add = false;
      permission.edit = false;
      permission.delete = false;
    }
  }

  selectAllPermissions() {
    if (!this.selectedEmployee) return;

    this.selectedEmployee.permissions.forEach((permission) => {
      permission.view = true;
      permission.add = true;
      permission.edit = true;
      permission.delete = true;
    });
  }

  clearAllPermissions() {
    if (!this.selectedEmployee) return;

    this.selectedEmployee.permissions.forEach((permission) => {
      permission.view = false;
      permission.add = false;
      permission.edit = false;
      permission.delete = false;
    });
  }

  resetPermissions() {
    if (!this.selectedEmployee) return;

    this.selectedEmployee.permissions.forEach((permission) => {
      permission.view = false;
      permission.add = false;
      permission.edit = false;
      permission.delete = false;
    });
  }

  savePermissions() {
    if (!this.selectedEmployee) return;

    alert(`Permissions updated for ${this.selectedEmployee.name}`);
  }

  getEmployeePermissionCount(employee: EmployeeAccess): number {
    return employee.permissions.filter((p) => p.view || p.add || p.edit || p.delete).length;
  }
}
