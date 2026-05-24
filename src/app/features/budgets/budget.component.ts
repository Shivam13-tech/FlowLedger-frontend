import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './budgets.component.html',
})
export class BudgetsComponent {
  private http = inject(HttpClient);

  private baseUrl = 'https://flowledger-backend-1hwu.onrender.com/api';

  showModal = false;

  budgets = signal<any[]>([]);
  departments = signal<any[]>([]);

  form = {
    departmentId: '',
    month: 5,
    year: 2026,
    monthlyLimit: 0,
  };

  ngOnInit() {
    this.loadBudgets();
    this.loadDepartments();
  }

  // ===== DEPARTMENTS =====
  loadDepartments() {
    this.http.get<any>(`${this.baseUrl}/departments`).subscribe({
      next: (res) => this.departments.set(res.data || []),
    });
  }

  // ===== BUDGETS =====
  loadBudgets() {
    this.http.get<any>(`${this.baseUrl}/budgets`).subscribe({
      next: (res) => {
        this.budgets.set(res.data || []);
      },
    });
  }

  // ===== CREATE BUDGET =====
  save() {
    const payload = {
      departmentId: this.form.departmentId,
      month: Number(this.form.month),
      year: Number(this.form.year),
      monthlyLimit: Number(this.form.monthlyLimit),
    };

    this.http.post<any>(`${this.baseUrl}/budgets`, payload).subscribe({
      next: () => {
        this.loadBudgets();
        this.reset();
        this.showModal = false;
      },
    });
  }

  reset() {
    this.form = {
      departmentId: '',
      month: 5,
      year: 2026,
      monthlyLimit: 0,
    };
  }
}
