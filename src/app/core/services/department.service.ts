import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class DepartmentService {
  private http = inject(HttpClient);
  private baseUrl = 'https://flowledger-backend-1hwu.onrender.com/api';

  getDepartments() {
    return this.http.get<any>(`${this.baseUrl}/departments`);
  }

  createDepartment(payload: { name: string }) {
    return this.http.post<any>(`${this.baseUrl}/departments`, payload);
  }
}
