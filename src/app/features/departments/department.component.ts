import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DepartmentService } from '../../core/services/department.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './departments.component.html',
})
export class DepartmentsComponent {
  private service = inject(DepartmentService);

  name = '';
  showModal = false;

  departments = signal<any[]>([]);
  loading = signal(false);

  ngOnInit() {
    this.loadDepartments();
  }

  loadDepartments() {
    this.service.getDepartments().subscribe((res) => {
      this.departments.set(res.data);
    });
  }

  add() {
    this.service.createDepartment({ name: this.name }).subscribe(() => {
      this.name = '';
      this.showModal = false;
      this.loadDepartments();
    });
  }
}
