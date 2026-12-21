import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  adminName = 'Restaurant Admin';
  restaurantName = 'Restaurant Management';

  stats = [
    {
      title: 'Total Revenue',
      value: '₹4,82,650',
      change: '+12.8%',
      description: 'Compared to last month',
      icon: '₹',
      color: 'orange',
    },
    {
      title: 'Total Employees',
      value: '48',
      change: '+4',
      description: 'New employees this month',
      icon: '👥',
      color: 'blue',
    },
    {
      title: 'Attendance Today',
      value: '42 / 48',
      change: '87.5%',
      description: 'Employee attendance',
      icon: '✓',
      color: 'green',
    },
    {
      title: 'Pending Leaves',
      value: '06',
      change: 'Action required',
      description: 'Waiting for approval',
      icon: '◷',
      color: 'purple',
    },
  ];

  revenueData = [
    { day: 'Mon', value: 55 },
    { day: 'Tue', value: 72 },
    { day: 'Wed', value: 45 },
    { day: 'Thu', value: 88 },
    { day: 'Fri', value: 65 },
    { day: 'Sat', value: 100 },
    { day: 'Sun', value: 82 },
  ];

  departments = [
    { name: 'Kitchen', employees: 16, percentage: 100, color: '#E76F51' },
    { name: 'Front Desk', employees: 10, percentage: 62, color: '#E9A23B' },
    { name: 'Service Staff', employees: 14, percentage: 87, color: '#4D9B83' },
    { name: 'Management', employees: 8, percentage: 50, color: '#7187C7' },
  ];

  attendance = [
    {
      name: 'Rahul Sharma',
      role: 'Restaurant Manager',
      time: '09:02 AM',
      status: 'Present',
      initials: 'RS',
    },
    { name: 'Priya Verma', role: 'Cashier', time: '09:15 AM', status: 'Present', initials: 'PV' },
    { name: 'Amit Kumar', role: 'Kitchen Staff', time: '--', status: 'Absent', initials: 'AK' },
    { name: 'Neha Singh', role: 'Supervisor', time: '09:30 AM', status: 'Late', initials: 'NS' },
  ];

  leaveRequests = [
    {
      name: 'Amit Kumar',
      role: 'Kitchen Staff',
      type: 'Casual Leave',
      date: '22 Dec 2026',
      days: 2,
      initials: 'AK',
    },
    {
      name: 'Neha Singh',
      role: 'Supervisor',
      type: 'Sick Leave',
      date: '23 Dec 2026',
      days: 1,
      initials: 'NS',
    },
    {
      name: 'Rohit Verma',
      role: 'Service Staff',
      type: 'Personal Leave',
      date: '24 Dec 2026',
      days: 3,
      initials: 'RV',
    },
  ];

  activities = [
    {
      title: 'New employee added',
      description: 'Anjali Sharma was added to the staff directory.',
      time: '10:42 AM',
      icon: '👤',
    },
    {
      title: 'Leave request submitted',
      description: 'Amit Kumar submitted a casual leave request.',
      time: '10:15 AM',
      icon: '📅',
    },
    {
      title: 'Role permissions updated',
      description: 'Cashier access permissions were modified.',
      time: '09:50 AM',
      icon: '🔐',
    },
    {
      title: 'Monthly report generated',
      description: 'November attendance report is ready.',
      time: '09:30 AM',
      icon: '📊',
    },
  ];

  approveLeave(index: number) {
    this.leaveRequests.splice(index, 1);
    this.stats[3].value = String(this.leaveRequests.length).padStart(2, '0');
  }

  rejectLeave(index: number) {
    this.leaveRequests.splice(index, 1);
    this.stats[3].value = String(this.leaveRequests.length).padStart(2, '0');
  }

  exportReport() {
    window.print();
  }
}
