export type MemberStatus = 'paid' | 'due' | 'overdue';

export type PlanType = 'monthly' | 'quarterly' | 'half_yearly' | 'annual';

export interface Member {
  id: string;
  name: string;
  phone: string;
  address?: string;
  joinDate: string; // YYYY-MM-DD
  lastPaidDate: string; // YYYY-MM-DD
  nextDueDate: string; // YYYY-MM-DD
  planType: PlanType;
  feeAmount: number;
  notes?: string;
  active: boolean;
}

export interface GymSettings {
  gymName: string;
  ownerName: string;
  phone: string;
  currency: string;
  defaultFee: number;
  whatsappTemplate: string;
}

export interface DashboardStats {
  totalMembers: number;
  paidCount: number;
  dueCount: number;
  overdueCount: number;
  monthlyRevenueCollected: number;
  monthlyRevenuePending: number;
}
