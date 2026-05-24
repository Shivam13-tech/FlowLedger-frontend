import { Component, inject, signal, HostListener } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './shell.component.html',
})
export class ShellComponent {
  sidebarOpen = signal(false);

  private router = inject(Router);
  private authService = inject(AuthService);

  constructor() {
    // auto-open sidebar on desktop
    if (window.innerWidth >= 768) {
      this.sidebarOpen.set(true);
    }
  }

  @HostListener('window:resize')
  onResize() {
    if (window.innerWidth >= 768) {
      this.sidebarOpen.set(true);
    }
  }

  toggleSidebar() {
    this.sidebarOpen.set(!this.sidebarOpen());
  }

  logout() {
    this.authService.logout();
    this.router.navigateByUrl('/auth/login');
  }
}
