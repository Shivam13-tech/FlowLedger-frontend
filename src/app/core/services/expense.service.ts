import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private http = inject(HttpClient);

  private baseUrl = 'https://flowledger-backend-1hwu.onrender.com/api';

  getExpenses() {
    return this.http.get<any>(`${this.baseUrl}/expenses`);
  }

  createExpense(data: any) {
    return this.http.post<any>(`${this.baseUrl}/expenses`, data);
  }

  submitExpense(id: string) {
    return this.http.patch<any>(`${this.baseUrl}/expenses/${id}/submit`, {});
  }

  uploadReceipt(formData: FormData) {
    return this.http.post<any>(`${this.baseUrl}/s3/upload`, formData);
  }
}
