import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../../core/services/expense.service';
import { DashboardService } from '../../core/services/dashboard.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './expenses.component.html',
})
export class ExpensesComponent {
  private expenseService = inject(ExpenseService);
  private dashboardService = inject(DashboardService);

  showModal = false;
  loading = signal(false);

  expenses = signal<any[]>([]);
  departments = signal<any[]>([]);

  // Receipt state
  receiptUrl: string | null = null;
  receiptKey: string | null = null;
  receiptUploaded: boolean = false;

  form = {
    departmentId: '',
    title: '',
    description: '',
    amount: null as any,
    category: '',
  };

  ngOnInit() {
    this.loadExpenses();
    this.loadDepartments();
  }

  loadExpenses() {
    this.expenseService.getExpenses().subscribe((res) => {
      this.expenses.set(res.data);
    });
  }

  loadDepartments() {
    this.dashboardService.getDepartments().subscribe((res) => {
      this.departments.set(res.data);
    });
  }

  // Upload receipt
  onFileSelected(event: any) {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    this.expenseService.uploadReceipt(formData).subscribe({
      next: (res) => {
        this.receiptUrl = res.url;
        this.receiptKey = res.key;
        this.receiptUploaded = true;

        alert('Receipt attached successfully');
      },
      error: () => {
        alert('Upload failed');
      },
    });
  }

  // Remove receipt (frontend only)
  removeReceipt() {
    this.receiptUrl = null;
    this.receiptKey = null;
    this.receiptUploaded = false;
  }

  createExpense() {
    const payload = {
      departmentId: this.form.departmentId,
      title: this.form.title,
      description: this.form.description,
      amount: Number(this.form.amount),
      category: this.form.category,
      receiptUrl: this.receiptUrl || null,
    };

    this.expenseService.createExpense(payload).subscribe({
      next: () => {
        this.loadExpenses();
        this.resetForm();
        this.showModal = false;
      },
    });
  }

  submit(id: string) {
    this.expenseService.submitExpense(id).subscribe({
      next: () => this.loadExpenses(),
    });
  }

  private resetForm() {
    this.form = {
      departmentId: '',
      title: '',
      description: '',
      amount: 0,
      category: '',
    };

    this.receiptUrl = null;
    this.receiptKey = null;
    this.receiptUploaded = false;
  }
}
