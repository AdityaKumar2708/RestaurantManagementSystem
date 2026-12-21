import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.scss',
})
export class Settings {
  activeTab = 'General';

  tabs = [
    'General',
    'Restaurant Profile',
    'Business Hours',
    'Notifications',
    'Security',
    'System Preferences',
  ];

  restaurant = {
    name: 'Restaurant',
    email: 'admin@restaurant.com',
    phone: '',
    address: '',
    currency: 'INR',
    timezone: 'Asia/Kolkata',
    taxRate: 5,
  };

  businessHours = {
    openingTime: '09:00',
    closingTime: '23:00',
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  };

  notifications = {
    newOrder: true,
    lowStock: true,
    newEmployee: true,
    leaveRequest: true,
    paymentAlert: true,
  };

  security = {
    twoFactorAuth: false,
    sessionTimeout: 30,
    passwordExpiry: 90,
  };

  systemPreferences = {
    dateFormat: 'DD-MM-YYYY',
    timeFormat: '12 Hour',
    language: 'English',
    compactView: false,
  };

  setTab(tab: string) {
    this.activeTab = tab;
  }

  saveSettings() {
    alert('Admin settings saved successfully.');
  }

  resetSettings() {
    if (confirm('Reset all settings to default values?')) {
      window.location.reload();
    }
  }
}
