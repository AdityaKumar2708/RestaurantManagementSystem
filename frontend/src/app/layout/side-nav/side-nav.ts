
import { Router, NavigationEnd } from '@angular/router';
import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { filter } from 'rxjs';

@Component({
  selector: 'app-side-nav',
  standalone: true,
  imports: [],
  templateUrl: './side-nav.html',
  styleUrl: './side-nav.scss',
})
export class SideNav implements OnInit {
  constructor(private router: Router) {
    this.updatePanelFromRoute();

    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.updatePanelFromRoute();
    });
  }

  ngOnInit() {
    this.router.events.subscribe(() => {
      const currentRoute = this.router.url;

      if (currentRoute.startsWith('/admin')) {
        this.isAdminPanel = true;
      } else if (currentRoute.startsWith('/employee')) {
        this.isAdminPanel = false;
      }

      const currentLink = this.links.find((link) => link.route === currentRoute);

      if (currentLink) {
        this.activeLink = currentLink.name;
      }
    });
  }

  isAdmin = true;
  isAdminPanel = false;
  activeLink = 'Dashboard';
  @Input() sidebarOpen = true;
  @Output() closeRequested = new EventEmitter<void>();

  employeeLinks = [
    { name: 'Dashboard', icon: '▦', route: '/employee/dashboard' },
    { name: 'Items', icon: '◫', route: '/employee/items' },
    { name: 'Orders', icon: '▤', route: '/employee/orders' },
    { name: 'Billing / POS', icon: '▣', route: '/employee/billing' },
    { name: 'Tables', icon: '▥', route: '/employee/tables' },
    { name: 'Coupons', icon: '％', route: '/employee/coupons' },
    { name: 'Categories', icon: '▧', route: '/employee/categories' },
    { name: 'Settings', icon: '⚙', route: '/employee/settings' },
    { name: 'HR', icon: '♙', route: '/employee/hr' },
  ];

  adminLinks = [
    { name: 'Dashboard', icon: '▦', route: '/admin/dashboard' },
    { name: 'Employees', icon: '♙', route: '/admin/employees' },
    { name: 'Roles & Permissions', icon: '♧', route: '/admin/roles-permissions' },
    { name: 'HR Management', icon: '◷', route: '/admin/hr-management' },
    { name: 'Settings', icon: '⚙', route: '/admin/settings' },
  ];

  get links() {
    return this.isAdminPanel ? this.adminLinks : this.employeeLinks;
  }

  updatePanelFromRoute() {
    const url = this.router.url;

    if (url.startsWith('/admin')) {
      this.isAdminPanel = true;
    } else if (url.startsWith('/employee')) {
      this.isAdminPanel = false;
    }

    this.activeLink = this.links.find((link) => link.route === url)?.name ?? 'Dashboard';
  }

  switchPanel() {
    this.isAdminPanel = !this.isAdminPanel;

    const dashboardRoute = this.isAdminPanel ? '/admin/dashboard' : '/employee/dashboard';

    this.router.navigateByUrl(dashboardRoute);
  }

  selectLink(link: { name: string; icon: string; route: string }) {
    console.log('CLICKED LINK:', link);
    console.log('NAVIGATING TO:', link.route);

    this.activeLink = link.name;

    this.router.navigateByUrl(link.route).then((success) => {
      console.log('NAVIGATION SUCCESS:', success);
      console.log('FINAL URL:', this.router.url);
    });
  }

  closeSidebar() {
    this.closeRequested.emit();
  }
}
