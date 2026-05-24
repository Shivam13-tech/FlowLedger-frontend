export interface Expense {
  id: number;
  title: string;
  description: string;
  amount: number;
  category: string;
  status: 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'REJECTED';
  created_at: string;
}