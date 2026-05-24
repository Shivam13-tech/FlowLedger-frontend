import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ApprovalService } from '../../core/services/approval.service';
import { DashboardService } from '../../core/services/dashboard.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './approvals.component.html',
})
export class ApprovalsComponent {
  private approvalService = inject(ApprovalService);
  private dashboardService = inject(DashboardService);

  pending = signal<any[]>([]);
  departments = signal<any[]>([]);

  showRejectModal = false;
  selectedId: string | null = null;
  comment = '';

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    // 1. departments
    this.dashboardService.getDepartments().subscribe((res) => {
      this.departments.set(res.data || []);
    });

    // 2. approvals
    this.loadApprovals();
  }

  loadApprovals() {
    this.approvalService.getPendingApprovals().subscribe((res) => {
      const approvals = res.data || [];

      const enriched = approvals.map((a: any) => ({
        ...a,
        department_name:
          this.departments().find((d) => d.id === a.department_id)?.name || 'Unknown',
      }));

      this.pending.set(enriched);
    });
  }

  approve(id: string) {
    this.approvalService.approve(id).subscribe(() => {
      this.loadApprovals();
    });
  }

  openReject(id: string) {
    this.selectedId = id;
    this.showRejectModal = true;
  }

  confirmReject() {
    if (!this.selectedId) return;

    this.approvalService.reject(this.selectedId, this.comment).subscribe(() => {
      this.comment = '';
      this.selectedId = null;
      this.showRejectModal = false;
      this.loadApprovals();
    });
  }
}
