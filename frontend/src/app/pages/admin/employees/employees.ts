import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dob: string;
  idType: string;
  idNumber: string;
  position: string;
  password: string;
  status: 'Active' | 'Inactive';
  permissions: {
    ordersView: boolean;
    ordersManage: boolean;
    productsView: boolean;
    productsManage: boolean;
    customersView: boolean;
    customersManage: boolean;
  };
}

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-employees',
  styleUrl: './employees.scss',
  templateUrl: './employees.html',
})
export class Employees {
  searchText = '';
  selectedRole = 'All';
  selectedStatus = 'All';
  showAddModal = false;

  roles = [
    'Admin',
    'Manager',
    'Restaurant Manager',
    'Cashier',
    'Reception Staff',
    'Kitchen Staff',
    'Service Staff',
  ];

  employees: Employee[] = [
    {
      id: 'EMP001',
      firstName: 'Rahul',
      lastName: 'Sharma',
      email: 'rahul@restaurant.com',
      phone: '9876543210',
      dob: '1995-04-12',
      idType: 'Aadhaar',
      idNumber: 'XXXX-XXXX-1234',
      position: 'Restaurant Manager',
      password: '',
      status: 'Active',
      permissions: {
        ordersView: true,
        ordersManage: true,
        productsView: true,
        productsManage: false,
        customersView: true,
        customersManage: false,
      },
    },
    {
      id: 'EMP002',
      firstName: 'Priya',
      lastName: 'Verma',
      email: 'priya@restaurant.com',
      phone: '9876543211',
      dob: '1998-06-20',
      idType: 'PAN',
      idNumber: 'ABCDE1234F',
      position: 'Cashier',
      password: '',
      status: 'Active',
      permissions: {
        ordersView: true,
        ordersManage: true,
        productsView: false,
        productsManage: false,
        customersView: true,
        customersManage: false,
      },
    },
    {
      id: 'EMP003',
      firstName: 'Amit',
      lastName: 'Kumar',
      email: 'amit@restaurant.com',
      phone: '9876543212',
      dob: '1997-09-15',
      idType: 'Driving Licence',
      idNumber: 'DL-123456789',
      position: 'Kitchen Staff',
      password: '',
      status: 'Inactive',
      permissions: {
        ordersView: false,
        ordersManage: false,
        productsView: false,
        productsManage: false,
        customersView: false,
        customersManage: false,
      },
    },
    {
      id: 'EMP004',
      firstName: 'Neha',
      lastName: 'Singh',
      email: 'neha@restaurant.com',
      phone: '9876543213',
      dob: '1996-02-10',
      idType: 'Voter ID',
      idNumber: 'ABC1234567',
      position: 'Service Staff',
      password: '',
      status: 'Active',
      permissions: {
        ordersView: true,
        ordersManage: false,
        productsView: false,
        productsManage: false,
        customersView: false,
        customersManage: false,
      },
    },
  ];

  newEmployee: Employee = this.createEmptyEmployee();

  get filteredEmployees(): Employee[] {
    const search = this.searchText.toLowerCase().trim();

    return this.employees.filter((employee) => {
      const fullName = `${employee.firstName} ${employee.lastName}`.toLowerCase();

      const matchesSearch =
        fullName.includes(search) ||
        employee.id.toLowerCase().includes(search) ||
        employee.email.toLowerCase().includes(search) ||
        employee.phone.includes(search);

      const matchesRole = this.selectedRole === 'All' || employee.position === this.selectedRole;

      const matchesStatus =
        this.selectedStatus === 'All' || employee.status === this.selectedStatus;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }

  get totalEmployees(): number {
    return this.employees.length;
  }

  get activeEmployees(): number {
    return this.employees.filter((e) => e.status === 'Active').length;
  }

  get inactiveEmployees(): number {
    return this.employees.filter((e) => e.status === 'Inactive').length;
  }

  get managerCount(): number {
    return this.employees.filter(
      (e) =>
        e.position === 'Manager' || e.position === 'Restaurant Manager' || e.position === 'Admin',
    ).length;
  }

  createEmptyEmployee(): Employee {
    return {
      id: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dob: '',
      idType: 'Aadhaar',
      idNumber: '',
      position: 'Cashier',
      password: '',
      status: 'Active',
      permissions: {
        ordersView: false,
        ordersManage: false,
        productsView: false,
        productsManage: false,
        customersView: false,
        customersManage: false,
      },
    };
  }

  openAddModal() {
    this.newEmployee = this.createEmptyEmployee();
    this.newEmployee.id = this.generateEmployeeId();
    this.showAddModal = true;
  }

  closeAddModal() {
    this.showAddModal = false;
  }

  generateEmployeeId(): string {
    const nextId = this.employees.length + 1;
    return 'EMP' + String(nextId).padStart(3, '0');
  }

  updatePermission(
    type: 'orders' | 'products' | 'customers',
    action: 'view' | 'manage',
    checked: boolean,
  ) {
    const permissions = this.newEmployee.permissions;

    if (type === 'orders') {
      if (action === 'manage') {
        permissions.ordersManage = checked;
        permissions.ordersView = checked || permissions.ordersView;
      } else {
        permissions.ordersView = checked;
        if (!checked) permissions.ordersManage = false;
      }
    }

    if (type === 'products') {
      if (action === 'manage') {
        permissions.productsManage = checked;
        permissions.productsView = checked || permissions.productsView;
      } else {
        permissions.productsView = checked;
        if (!checked) permissions.productsManage = false;
      }
    }

    if (type === 'customers') {
      if (action === 'manage') {
        permissions.customersManage = checked;
        permissions.customersView = checked || permissions.customersView;
      } else {
        permissions.customersView = checked;
        if (!checked) permissions.customersManage = false;
      }
    }
  }

  addEmployee() {
    if (
      !this.newEmployee.firstName.trim() ||
      !this.newEmployee.lastName.trim() ||
      !this.newEmployee.email.trim() ||
      !this.newEmployee.phone.trim() ||
      !this.newEmployee.password.trim() ||
      !this.newEmployee.idNumber.trim()
    ) {
      alert('Please fill all required fields.');
      return;
    }

    const emailExists = this.employees.some(
      (employee) => employee.email.toLowerCase() === this.newEmployee.email.toLowerCase(),
    );

    if (emailExists) {
      alert('This email is already registered.');
      return;
    }

    this.employees.unshift({ ...this.newEmployee });
    this.showAddModal = false;
    this.searchText = '';
    this.selectedRole = 'All';
    this.selectedStatus = 'All';
  }

  toggleStatus(employee: Employee) {
    employee.status = employee.status === 'Active' ? 'Inactive' : 'Active';
  }

  resetFilters() {
    this.searchText = '';
    this.selectedRole = 'All';
    this.selectedStatus = 'All';
  }
}
