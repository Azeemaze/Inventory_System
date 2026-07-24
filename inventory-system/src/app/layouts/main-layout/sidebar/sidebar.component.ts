import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

interface SidebarMenuItem {
  key: string;
  route: string;
  label: string;
  icon: string;
  highlight?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  readonly isAuthenticated$ = this.auth.isAuthenticated$;
  isMenuOpen = false;

  readonly menuItems: SidebarMenuItem[] = [
    { key: 'dashboard', route: '/dashboard', label: 'Dashboard', icon: '⌂' },
    { key: 'products', route: '/products', label: 'Product List', icon: '▣' },
    { key: 'products:add', route: '/products/add', label: 'Add Product', icon: '＋', highlight: true },
    { key: 'products:issue', route: '/products/issue', label: 'Issue Product', icon: '⇣' },
    { key: 'products:issue:view', route: '/products/issue/view', label: 'View Issued Issue', icon: '👁️' },
    { key: 'users', route: '/users', label: 'User Configuration', icon: '👥' },
    { key: 'users:add', route: '/users/add', label: 'Add User', icon: '👤' }
  ];

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  get visibleMenuItems(): SidebarMenuItem[] {
    return this.menuItems.filter((item) => this.auth.hasMenuAccess(item.key));
  }

  openProductPage(): void {
    this.router.navigate(['/products/add']);
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  logout(): void {
    this.closeMenu();
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
