import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private apiUrl = `${environment.apiUrl}/auth`;

  user = signal<any>(null);
  loading = signal(false);

  constructor() {
    this.restoreUser(); // 🔥 IMPORTANT FIX
  }

  login(data: any) {
    return this.http.post<any>(`${this.apiUrl}/login`, data);
  }

  register(data: any) {
    return this.http.post<any>(`${this.apiUrl}/register`, data);
  }

  saveAuth(response: any) {
    console.log('Saving auth:', response.data);
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));
    this.user.set(response.data.user);
  }

  restoreUser() {
    const user = localStorage.getItem('user');

    if (!user || user === 'undefined' || user === 'null') {
      this.user.set(null);
      return;
    }

    try {
      this.user.set(JSON.parse(user));
    } catch (e) {
      console.warn('Invalid user in localStorage, clearing it');
      localStorage.removeItem('user');
      this.user.set(null);
    }
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    this.user.set(null);
    this.router.navigate(['/auth/login']);
  }

  isAuthenticated() {
    return !!localStorage.getItem('token');
  }
}
