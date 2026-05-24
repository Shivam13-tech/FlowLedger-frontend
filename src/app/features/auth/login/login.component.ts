import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  loading = signal(false);
  error = signal('');

  form = {
    email: '',
    password: '',
  };

  login() {
    if (!this.form.email || !this.form.password) {
      this.error.set('Email and password are required');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.authService
      .login(this.form)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => {
          this.authService.saveAuth(res);

          // IMPORTANT: redirect after login
          this.router.navigateByUrl('/dashboard');
        },
        error: (err) => {
          this.error.set(err?.error?.message || 'Invalid credentials');
        },
      });
  }
}
