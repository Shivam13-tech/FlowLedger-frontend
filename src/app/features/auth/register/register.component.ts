import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  loading = signal(false);
  error = signal('');

  form = {
    orgName: '',
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  };

  register() {
    if (!this.form.orgName || !this.form.email || !this.form.password) {
      this.error.set('Please fill all required fields');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.authService
      .register(this.form)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => {
          this.authService.saveAuth(res);

          // after register → dashboard
          this.router.navigateByUrl('/dashboard');
        },
        error: (err) => {
          this.error.set(err?.error?.message || 'Registration failed');
        },
      });
  }
}
