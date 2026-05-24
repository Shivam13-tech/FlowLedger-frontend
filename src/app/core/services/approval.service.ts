import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApprovalService {
  private http = inject(HttpClient);
  private baseUrl = 'https://flowledger-backend-1hwu.onrender.com/api';

  getPendingApprovals() {
    return this.http.get<any>(`${this.baseUrl}/approvals/pending`);
  }

  approve(id: string) {
    return this.http.patch(`${this.baseUrl}/approvals/${id}/approve`, {});
  }

  reject(id: string, comment: string) {
    return this.http.patch(`${this.baseUrl}/approvals/${id}/reject`, { comment });
  }
}
