import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  role: 'Admin' | 'Employee' = 'Employee';

  email = '';
  password = '';

  showPassword = false;
  loading = false;
  errorMessage = '';

  constructor(private router: Router) {}

  setRole(role: 'Admin' | 'Employee') {
    this.role = role;
    this.errorMessage = '';
  }

  login() {
    this.errorMessage = '';

    if (!this.email.trim() || !this.password.trim()) {
      this.errorMessage = 'Please enter email and password.';
      return;
    }

    this.loading = true;

    // Demo frontend authentication only
    const adminEmail = 'admin@restaurant.com';
    const adminPassword = 'Admin@123';

    const employeeEmail = 'employee@restaurant.com';
    const employeePassword = 'Employee@123';

    if (this.role === 'Admin' && this.email === adminEmail && this.password === adminPassword) {
      this.router.navigateByUrl('/admin/dashboard');
    } else if (
      this.role === 'Employee' &&
      this.email === employeeEmail &&
      this.password === employeePassword
    ) {
      this.router.navigateByUrl('/employee/dashboard');
    } else {
      this.errorMessage = 'Invalid credentials for selected account type.';
    }

    this.loading = false;
  }
}
