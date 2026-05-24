import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class BudgetService {
  private http = inject(HttpClient);
  private baseUrl = 'https://flowledger-backend-1hwu.onrender.com/api';

  getBudgets() {
    return this.http.get<any>(`${this.baseUrl}/budgets`);
  }

  createBudget(data: any) {
    return this.http.post<any>(`${this.baseUrl}/budgets`, data);
  }

  getSummary(data: any) {
    return this.http.post<any>(`${this.baseUrl}/budgets/summary`, data);
  }
}
