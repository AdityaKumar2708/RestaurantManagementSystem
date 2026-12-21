import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-settings',
  styleUrl: './settings.scss',
  templateUrl: './settings.html',
})
export class Settings {
  darkMode = false;
  emailNotifications = true;
  orderNotifications = true;
  attendanceReminders = true;
  announcements = true;

  selectedLanguage = 'English';

  saveSettings() {
    alert('Settings saved successfully!');
  }

  resetSettings() {
    this.darkMode = false;
    this.emailNotifications = true;
    this.orderNotifications = true;
    this.attendanceReminders = true;
    this.announcements = true;
    this.selectedLanguage = 'English';
  }

  changePassword() {
    alert('Change password feature will be connected to authentication.');
  }

  logout() {
    if (confirm('Are you sure you want to logout?')) {
      alert('Logout authentication will be connected later.');
    }
  }

  contactAdmin() {
    alert('Please contact your restaurant administrator.');
  }
}
