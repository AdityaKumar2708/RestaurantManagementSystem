import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-hr',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './hr.html',
  styleUrl: './hr.scss',
})
export class Hr {
  activeTab = 'Overview';
  searchText = '';

  tabs = ['Overview', 'Employees', 'Attendance', 'Leave Management', 'Holidays'];

  employees = [
    {
      id: 'EMP001',
      name: 'Rahul Sharma',
      role: 'Reception Staff',
      department: 'Front Desk',
      status: 'Present',
      attendance: '92%',
      leave: 2,
    },
    {
      id: 'EMP002',
      name: 'Priya Verma',
      role: 'Cashier',
      department: 'Billing',
      status: 'Present',
      attendance: '96%',
      leave: 1,
    },
    {
      id: 'EMP003',
      name: 'Amit Kumar',
      role: 'Kitchen Staff',
      department: 'Kitchen',
      status: 'Absent',
      attendance: '85%',
      leave: 4,
    },
    {
      id: 'EMP004',
      name: 'Neha Singh',
      role: 'Manager',
      department: 'Management',
      status: 'On Leave',
      attendance: '98%',
      leave: 1,
    },
  ];

  leaves = [
    { name: 'Amit Kumar', type: 'Casual Leave', date: '21 Dec 2026', days: 1, status: 'Pending' },
    { name: 'Neha Singh', type: 'Sick Leave', date: '21 Dec 2026', days: 2, status: 'Approved' },
  ];

  holidays = [
    { name: 'Christmas', date: '25 Dec 2026', type: 'Public Holiday' },
    { name: 'New Year', date: '01 Jan 2027', type: 'Public Holiday' },
  ];

  setTab(tab: string) {
    this.activeTab = tab;
  }

  get filteredEmployees() {
    return this.employees.filter(
      (employee) =>
        employee.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        employee.id.toLowerCase().includes(this.searchText.toLowerCase()) ||
        employee.department.toLowerCase().includes(this.searchText.toLowerCase()),
    );
  }

  exportReport() {
    window.print();
  }

  approveLeave(index: number) {
    this.leaves[index].status = 'Approved';
  }

  rejectLeave(index: number) {
    this.leaves[index].status = 'Rejected';
  }
}
