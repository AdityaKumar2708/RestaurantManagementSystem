import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  joiningDate: string;
  salary: number;
  status: 'Active' | 'Inactive';
  attendance: 'Present' | 'Absent' | 'On Leave' | 'Half Day';
  shift: string;
  initials: string;
}

interface LeaveRequest {
  id: string;
  employee: string;
  employeeId: string;
  type: string;
  from: string;
  to: string;
  days: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

@Component({
  selector: 'app-hr-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styleUrl: './hr-management.scss',
  templateUrl: './hr-management.html',
})
export class HrManagement {
  activeTab = 'Overview';
  searchText = '';
  selectedDepartment = 'All';
  selectedStatus = 'All';

  showEmployeeForm = false;
  editingEmployee = false;
  showLeaveDetails = false;

  selectedLeave: LeaveRequest | null = null;

  departments = ['Management', 'Front Desk', 'Billing', 'Kitchen', 'Service', 'HR', 'Marketing'];

  tabs = [
    'Overview',
    'Employees',
    'Attendance',
    'Leave Management',
    'Shifts',
    'Payroll',
    'Holidays',
    'Documents',
    'Reports',
  ];

  employees: Employee[] = [
    {
      id: 'EMP001',
      name: 'Rahul Sharma',
      email: 'rahul@restaurant.com',
      phone: '9876543210',
      department: 'Management',
      designation: 'Restaurant Manager',
      joiningDate: '2025-01-10',
      salary: 35000,
      status: 'Active',
      attendance: 'Present',
      shift: 'Morning',
      initials: 'RS',
    },
    {
      id: 'EMP002',
      name: 'Priya Verma',
      email: 'priya@restaurant.com',
      phone: '9876543211',
      department: 'Billing',
      designation: 'Cashier',
      joiningDate: '2025-03-15',
      salary: 22000,
      status: 'Active',
      attendance: 'Present',
      shift: 'Evening',
      initials: 'PV',
    },
    {
      id: 'EMP003',
      name: 'Amit Kumar',
      email: 'amit@restaurant.com',
      phone: '9876543212',
      department: 'Kitchen',
      designation: 'Chef',
      joiningDate: '2025-06-20',
      salary: 28000,
      status: 'Active',
      attendance: 'Absent',
      shift: 'Morning',
      initials: 'AK',
    },
    {
      id: 'EMP004',
      name: 'Neha Singh',
      email: 'neha@restaurant.com',
      phone: '9876543213',
      department: 'Service',
      designation: 'Service Staff',
      joiningDate: '2025-08-01',
      salary: 18000,
      status: 'Active',
      attendance: 'On Leave',
      shift: 'Evening',
      initials: 'NS',
    },
    {
      id: 'EMP005',
      name: 'Rohit Verma',
      email: 'rohit@restaurant.com',
      phone: '9876543214',
      department: 'Front Desk',
      designation: 'Reception Staff',
      joiningDate: '2024-11-05',
      salary: 20000,
      status: 'Inactive',
      attendance: 'Absent',
      shift: 'Morning',
      initials: 'RV',
    },
  ];

  leaves: LeaveRequest[] = [
    {
      id: 'LV001',
      employee: 'Amit Kumar',
      employeeId: 'EMP003',
      type: 'Casual Leave',
      from: '2026-12-22',
      to: '2026-12-23',
      days: 2,
      reason: 'Personal work',
      status: 'Pending',
    },
    {
      id: 'LV002',
      employee: 'Neha Singh',
      employeeId: 'EMP004',
      type: 'Sick Leave',
      from: '2026-12-21',
      to: '2026-12-21',
      days: 1,
      reason: 'Not feeling well',
      status: 'Pending',
    },
    {
      id: 'LV003',
      employee: 'Priya Verma',
      employeeId: 'EMP002',
      type: 'Earned Leave',
      from: '2026-12-15',
      to: '2026-12-16',
      days: 2,
      reason: 'Family function',
      status: 'Approved',
    },
  ];

  holidays = [
    { name: 'Christmas', date: '2026-12-25', type: 'Public Holiday' },
    { name: 'New Year', date: '2027-01-01', type: 'Public Holiday' },
    { name: 'Republic Day', date: '2027-01-26', type: 'National Holiday' },
  ];

  shifts = [
    { name: 'Morning Shift', start: '09:00 AM', end: '05:00 PM', employees: 12 },
    { name: 'Evening Shift', start: '05:00 PM', end: '01:00 AM', employees: 10 },
    { name: 'Night Shift', start: '01:00 AM', end: '09:00 AM', employees: 4 },
  ];

  payroll = [
    {
      id: 'EMP001',
      name: 'Rahul Sharma',
      salary: 35000,
      deduction: 1500,
      bonus: 2000,
      status: 'Pending',
    },
    {
      id: 'EMP002',
      name: 'Priya Verma',
      salary: 22000,
      deduction: 500,
      bonus: 0,
      status: 'Pending',
    },
    {
      id: 'EMP003',
      name: 'Amit Kumar',
      salary: 28000,
      deduction: 1000,
      bonus: 1500,
      status: 'Paid',
    },
    { id: 'EMP004', name: 'Neha Singh', salary: 18000, deduction: 0, bonus: 0, status: 'Pending' },
  ];

  employeeForm: Employee = this.emptyEmployee();

  get activeEmployees() {
    return this.employees.filter((e) => e.status === 'Active').length;
  }

  get inactiveEmployees() {
    return this.employees.filter((e) => e.status === 'Inactive').length;
  }

  get presentEmployees() {
    return this.employees.filter((e) => e.status === 'Active' && e.attendance === 'Present').length;
  }

  get absentEmployees() {
    return this.employees.filter((e) => e.status === 'Active' && e.attendance === 'Absent').length;
  }

  get onLeaveEmployees() {
    return this.employees.filter((e) => e.status === 'Active' && e.attendance === 'On Leave')
      .length;
  }

  get pendingLeaves() {
    return this.leaves.filter((l) => l.status === 'Pending').length;
  }

  get filteredEmployees() {
    const search = this.searchText.toLowerCase().trim();

    return this.employees.filter((employee) => {
      const matchesSearch =
        employee.name.toLowerCase().includes(search) ||
        employee.id.toLowerCase().includes(search) ||
        employee.email.toLowerCase().includes(search) ||
        employee.designation.toLowerCase().includes(search);

      const matchesDepartment =
        this.selectedDepartment === 'All' || employee.department === this.selectedDepartment;

      const matchesStatus =
        this.selectedStatus === 'All' || employee.status === this.selectedStatus;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }

  setTab(tab: string) {
    this.activeTab = tab;
    this.showEmployeeForm = false;
    this.showLeaveDetails = false;
  }

  emptyEmployee(): Employee {
    return {
      id: '',
      name: '',
      email: '',
      phone: '',
      department: 'Front Desk',
      designation: '',
      joiningDate: '',
      salary: 0,
      status: 'Active',
      attendance: 'Present',
      shift: 'Morning',
      initials: '',
    };
  }

  addEmployee() {
    this.employeeForm = this.emptyEmployee();
    this.editingEmployee = false;
    this.showEmployeeForm = true;
  }

  editEmployee(employee: Employee) {
    this.employeeForm = { ...employee };
    this.editingEmployee = true;
    this.showEmployeeForm = true;
  }

  saveEmployee() {
    if (
      !this.employeeForm.name.trim() ||
      !this.employeeForm.email.trim() ||
      !this.employeeForm.designation.trim()
    ) {
      alert('Please fill all required employee details.');
      return;
    }

    if (this.editingEmployee) {
      const index = this.employees.findIndex((e) => e.id === this.employeeForm.id);

      if (index !== -1) {
        this.employeeForm.initials = this.employeeForm.name
          .split(' ')
          .map((part) => part.charAt(0))
          .join('')
          .toUpperCase()
          .slice(0, 2);

        this.employees[index] = { ...this.employeeForm };
      }
    } else {
      this.employeeForm.id = 'EMP' + String(this.employees.length + 1).padStart(3, '0');

      this.employeeForm.initials = this.employeeForm.name
        .split(' ')
        .map((part) => part.charAt(0))
        .join('')
        .toUpperCase()
        .slice(0, 2);

      this.employees.unshift({ ...this.employeeForm });
    }

    this.showEmployeeForm = false;
    alert('Employee details saved successfully.');
  }

  cancelEmployeeForm() {
    this.showEmployeeForm = false;
  }

  toggleEmployeeStatus(employee: Employee) {
    employee.status = employee.status === 'Active' ? 'Inactive' : 'Active';
  }

  updateAttendance(employee: Employee, status: Employee['attendance']) {
    employee.attendance = status;
  }

  viewLeave(leave: LeaveRequest) {
    this.selectedLeave = leave;
    this.showLeaveDetails = true;
  }

  closeLeaveDetails() {
    this.selectedLeave = null;
    this.showLeaveDetails = false;
  }

  approveLeave(leave: LeaveRequest) {
    leave.status = 'Approved';
    this.closeLeaveDetails();
  }

  rejectLeave(leave: LeaveRequest) {
    leave.status = 'Rejected';
    this.closeLeaveDetails();
  }

  addHoliday() {
    const name = prompt('Enter holiday name:');
    if (!name?.trim()) return;

    const date = prompt('Enter date (YYYY-MM-DD):');
    if (!date?.trim()) return;

    this.holidays.push({
      name,
      date,
      type: 'Public Holiday',
    });
  }

  deleteHoliday(index: number) {
    if (confirm('Delete this holiday?')) {
      this.holidays.splice(index, 1);
    }
  }

  markPayrollPaid(index: number) {
    this.payroll[index].status = 'Paid';
  }

  exportReport() {
    window.print();
  }
}
