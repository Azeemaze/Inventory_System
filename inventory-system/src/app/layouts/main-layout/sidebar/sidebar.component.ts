import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  openProductPage(): void {
    this.router.navigate(['/products/add']);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}