import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private http = inject(HttpClient);
  private baseUrl = 'https://flowledger-backend-1hwu.onrender.com/api';

  getAnalytics() {
    return this.http.get<any>(`${this.baseUrl}/analytics/dashboard`);
  }

  getExpenses() {
    return this.http.get<any>(`${this.baseUrl}/expenses`);
  }

  getPendingApprovals() {
    return this.http.get<any>(`${this.baseUrl}/approvals/pending`);
  }

  getUsers() {
    return this.http.get<any>(`${this.baseUrl}/users`);
  }

  getDepartments() {
    return this.http.get<any>(`${this.baseUrl}/departments`);
  }

  getBudgetSummary(body: any) {
    return this.http.post<any>(`${this.baseUrl}/budgets/summary`, body);
  }
}
