import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private baseUrl = 'https://flowledger-backend-1hwu.onrender.com/api';

  getUsers() {
    return this.http.get<any>(`${this.baseUrl}/users`);
  }

  addUser(payload: any) {
    return this.http.post<any>(`${this.baseUrl}/users`, payload);
  }

  deactivateUser(id: string) {
    return this.http.patch<any>(`${this.baseUrl}/users/${id}/deactivate`, {});
  }
}
