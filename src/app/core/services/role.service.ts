import { Injectable, signal } from '@angular/core';

export type Role = 'ADMIN' | 'MANAGER' | 'EMPLOYEE';

@Injectable({ providedIn: 'root' })
export class RoleService {

  role = signal<Role>('MANAGER'); // mock default

  setRole(role: Role) {
    this.role.set(role);
  }

  isManager() {
    return this.role() === 'MANAGER';
  }

  isAdmin() {
    return this.role() === 'ADMIN';
  }
}