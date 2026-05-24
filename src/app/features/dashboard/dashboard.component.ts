import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../core/services/dashboard.service';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  private service = inject(DashboardService);

  loading = signal(true);

  analytics = signal<any>(null);
  expenses = signal<any[]>([]);

  approvals = signal<any[]>([]);
  users = signal<any[]>([]);
  departments = signal<any[]>([]);
  budget = signal<any>(null);

  ngOnInit() {
    this.loadDashboard();
  }

  loadDashboard() {
    this.loading.set(true);

    this.service.getAnalytics().subscribe((res) => {
      this.analytics.set(res.data);
    });

    this.service.getExpenses().subscribe((res) => {
      this.expenses.set(res.data);
    });

    this.service.getPendingApprovals().subscribe((res) => {
      this.approvals.set(res.data);
    });

    this.service.getUsers().subscribe((res) => {
      this.users.set(res.data);
    });

    this.service.getDepartments().subscribe((res) => {
      this.departments.set(res.data);
    });

    // budget (demo using first department)
    this.service
      .getBudgetSummary({
        departmentId: '575f1aaa-2d9e-4cdb-af82-dad05ad263c2',
        month: 5,
        year: 2026,
      })
      .subscribe((res) => {
        this.budget.set(res.data);
        this.loading.set(false);
      });
  }
}
