import { MemberStatus } from './types';

export function getTodayString(): string {
  const today = new Date();
  return today.toISOString().split('T')[0];
}

export function getMemberStatus(nextDueDateStr: string): MemberStatus {
  if (!nextDueDateStr) return 'paid';
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = new Date(nextDueDateStr);
  dueDate.setHours(0, 0, 0, 0);

  const diffTime = dueDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return 'overdue';
  } else if (diffDays <= 5) {
    return 'due';
  } else {
    return 'paid';
  }
}

export function getDaysRemainingText(nextDueDateStr: string): string {
  if (!nextDueDateStr) return '';
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = new Date(nextDueDateStr);
  dueDate.setHours(0, 0, 0, 0);

  const diffTime = dueDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    const overdueDays = Math.abs(diffDays);
    return `${overdueDays} day${overdueDays > 1 ? 's' : ''} overdue`;
  } else if (diffDays === 0) {
    return 'Due today';
  } else if (diffDays === 1) {
    return 'Due tomorrow';
  } else {
    return `Due in ${diffDays} days`;
  }
}

export function formatDateReadable(dateStr: string): string {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

export function calculateNextDueDate(startDateStr: string, planType: string): string {
  const date = startDateStr ? new Date(startDateStr) : new Date();
  let monthsToAdd = 1;

  if (planType === 'quarterly') monthsToAdd = 3;
  else if (planType === 'half_yearly') monthsToAdd = 6;
  else if (planType === 'annual') monthsToAdd = 12;

  date.setMonth(date.getMonth() + monthsToAdd);
  return date.toISOString().split('T')[0];
}
