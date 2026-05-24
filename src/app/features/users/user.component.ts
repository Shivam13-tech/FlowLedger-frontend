import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UserService } from '../../core/services/user.service';
import { DepartmentService } from '../../core/services/department.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
})
export class UsersComponent {
  private userService = inject(UserService);
  private deptService = inject(DepartmentService);

  showModal = false;

  users = signal<any[]>([]);
  departments = signal<any[]>([]);

  form = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'EMPLOYEE',
    departmentId: '',
  };

  ngOnInit() {
    this.loadUsers();
    this.loadDepartments();
  }

  loadUsers() {
    this.userService.getUsers().subscribe((res) => {
      this.users.set(res.data);
    });
  }

  loadDepartments() {
    this.deptService.getDepartments().subscribe((res: any) => {
      this.departments.set(res.data);
    });
  }

  addUser() {
    const payload = {
      firstName: this.form.firstName,
      lastName: this.form.lastName,
      email: this.form.email,
      password: this.form.password,
      role: this.form.role,
      departmentId: this.form.departmentId || null,
    };

    this.userService.addUser(payload).subscribe(() => {
      this.loadUsers();
      this.resetForm();
      this.showModal = false;
    });
  }

  deactivate(id: string) {
    this.userService.deactivateUser(id).subscribe(() => {
      this.loadUsers();
    });
  }

  private resetForm() {
    this.form = {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      role: 'EMPLOYEE',
      departmentId: '',
    };
  }
}
