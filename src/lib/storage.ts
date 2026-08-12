import { Member, GymSettings } from './types';
import { getTodayString, calculateNextDueDate } from './dateUtils';

const MEMBERS_KEY = 'flexflow_members_v4';
const SETTINGS_KEY = 'flexflow_settings_v4';

export const DEFAULT_SETTINGS: GymSettings = {
  gymName: 'Hefty Gym',
  ownerName: 'Hefty Gym Owner',
  phone: '+91 9634060320',
  currency: '₹',
  defaultFee: 1000,
  whatsappTemplate: `Hi {name}! 👋 Friendly reminder from Hefty Gym. Your monthly gym fee of {currency}{amount} is due on {dueDate}. Please renew to keep your workout streak going! 🏋️‍♂️ Thank you!`,
};

function getRelativeDateStr(offsetDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().split('T')[0];
}

const INITIAL_MEMBERS: Member[] = [
  {
    id: 'm1',
    name: 'Rahul Sharma',
    phone: '+91 9634060320',
    joinDate: getRelativeDateStr(-60),
    lastPaidDate: getRelativeDateStr(-35),
    nextDueDate: getRelativeDateStr(-5), // Overdue 5 days
    planType: 'monthly',
    feeAmount: 1000,
    notes: 'Morning heavy lifting slot',
    active: true,
  },
  {
    id: 'm2',
    name: 'Priya Patel',
    phone: '+91 9876543210',
    joinDate: getRelativeDateStr(-90),
    lastPaidDate: getRelativeDateStr(-32),
    nextDueDate: getRelativeDateStr(-2), // Overdue 2 days
    planType: 'monthly',
    feeAmount: 1200,
    notes: 'Personal training client',
    active: true,
  },
  {
    id: 'm3',
    name: 'Aman Verma',
    phone: '+91 9711223344',
    joinDate: getRelativeDateStr(-120),
    lastPaidDate: getRelativeDateStr(-28),
    nextDueDate: getRelativeDateStr(2), // Due in 2 days
    planType: 'monthly',
    feeAmount: 1000,
    notes: 'Prefers WhatsApp reminders in evening',
    active: true,
  },
  {
    id: 'm4',
    name: 'Deepak Kumar',
    phone: '+91 9810098100',
    joinDate: getRelativeDateStr(-45),
    lastPaidDate: getRelativeDateStr(-29),
    nextDueDate: getRelativeDateStr(1), // Due tomorrow
    planType: 'monthly',
    feeAmount: 1000,
    active: true,
  },
  {
    id: 'm5',
    name: 'Sneha Gupta',
    phone: '+91 9988776655',
    joinDate: getRelativeDateStr(-150),
    lastPaidDate: getRelativeDateStr(-10),
    nextDueDate: getRelativeDateStr(20), // Paid
    planType: 'monthly',
    feeAmount: 1200,
    notes: 'Cardio section regular',
    active: true,
  },
  {
    id: 'm6',
    name: 'Vikram Singh',
    phone: '+91 9540011223',
    joinDate: getRelativeDateStr(-180),
    lastPaidDate: getRelativeDateStr(-5),
    nextDueDate: getRelativeDateStr(25), // Paid
    planType: 'quarterly',
    feeAmount: 2700,
    active: true,
  },
  {
    id: 'm7',
    name: 'Neha Kapoor',
    phone: '+91 9123456789',
    joinDate: getRelativeDateStr(-200),
    lastPaidDate: getRelativeDateStr(-15),
    nextDueDate: getRelativeDateStr(15), // Paid
    planType: 'monthly',
    feeAmount: 1000,
    active: true,
  },
  {
    id: 'm8',
    name: 'Amit Patel',
    phone: '+91 9825012345',
    joinDate: getRelativeDateStr(-100),
    lastPaidDate: getRelativeDateStr(-38),
    nextDueDate: getRelativeDateStr(-8), // Overdue 8 days
    planType: 'monthly',
    feeAmount: 1000,
    notes: 'Evening batch',
    active: true,
  },
  {
    id: 'm9',
    name: 'Vikram Rathore',
    phone: '+91 9765432109',
    joinDate: getRelativeDateStr(-75),
    lastPaidDate: getRelativeDateStr(-27),
    nextDueDate: getRelativeDateStr(3), // Due in 3 days
    planType: 'monthly',
    feeAmount: 1500,
    active: true,
  },
  {
    id: 'm10',
    name: 'Ananya Sen',
    phone: '+91 9830011223',
    joinDate: getRelativeDateStr(-110),
    lastPaidDate: getRelativeDateStr(-31),
    nextDueDate: getRelativeDateStr(-1), // Overdue 1 day
    planType: 'monthly',
    feeAmount: 1200,
    active: true,
  },
  {
    id: 'm11',
    name: 'Rohan Verma',
    phone: '+91 9899887766',
    joinDate: getRelativeDateStr(-210),
    lastPaidDate: getRelativeDateStr(-8),
    nextDueDate: getRelativeDateStr(22), // Paid
    planType: 'monthly',
    feeAmount: 1000,
    active: true,
  },
  {
    id: 'm12',
    name: 'Sunita Rao',
    phone: '+91 9448012345',
    joinDate: getRelativeDateStr(-85),
    lastPaidDate: getRelativeDateStr(-26),
    nextDueDate: getRelativeDateStr(4), // Due in 4 days
    planType: 'monthly',
    feeAmount: 1000,
    active: true,
  },
  {
    id: 'm13',
    name: 'Tarun Malhotra',
    phone: '+91 9811223344',
    joinDate: getRelativeDateStr(-300),
    lastPaidDate: getRelativeDateStr(-12),
    nextDueDate: getRelativeDateStr(18), // Paid
    planType: 'quarterly',
    feeAmount: 3000,
    active: true,
  },
  {
    id: 'm14',
    name: 'Kavita Nair',
    phone: '+91 9847054321',
    joinDate: getRelativeDateStr(-140),
    lastPaidDate: getRelativeDateStr(-34),
    nextDueDate: getRelativeDateStr(-4), // Overdue 4 days
    planType: 'monthly',
    feeAmount: 1200,
    active: true,
  },
  {
    id: 'm15',
    name: 'Siddharth Mehta',
    phone: '+91 9820098200',
    joinDate: getRelativeDateStr(-160),
    lastPaidDate: getRelativeDateStr(-2),
    nextDueDate: getRelativeDateStr(28), // Paid
    planType: 'monthly',
    feeAmount: 1500,
    active: true,
  },
  {
    id: 'm16',
    name: 'Pooja Sharma',
    phone: '+91 9818012345',
    joinDate: getRelativeDateStr(-50),
    lastPaidDate: getRelativeDateStr(-29),
    nextDueDate: getRelativeDateStr(1), // Due in 1 day
    planType: 'monthly',
    feeAmount: 1000,
    active: true,
  },
  {
    id: 'm17',
    name: 'Kabir Khan',
    phone: '+91 9821098210',
    joinDate: getRelativeDateStr(-130),
    lastPaidDate: getRelativeDateStr(-36),
    nextDueDate: getRelativeDateStr(-6), // Overdue 6 days
    planType: 'monthly',
    feeAmount: 1000,
    notes: 'Crossfit enthusiast',
    active: true,
  },
  {
    id: 'm18',
    name: 'Divya Joshi',
    phone: '+91 9892012345',
    joinDate: getRelativeDateStr(-220),
    lastPaidDate: getRelativeDateStr(-14),
    nextDueDate: getRelativeDateStr(16), // Paid
    planType: 'monthly',
    feeAmount: 1000,
    active: true,
  },
  {
    id: 'm19',
    name: 'Manjunath K',
    phone: '+91 9845012345',
    joinDate: getRelativeDateStr(-360),
    lastPaidDate: getRelativeDateStr(-3),
    nextDueDate: getRelativeDateStr(27), // Paid
    planType: 'annual',
    feeAmount: 10000,
    active: true,
  },
  {
    id: 'm20',
    name: 'Harpreet Singh',
    phone: '+91 9814012345',
    joinDate: getRelativeDateStr(-70),
    lastPaidDate: getRelativeDateStr(-25),
    nextDueDate: getRelativeDateStr(5), // Due in 5 days
    planType: 'monthly',
    feeAmount: 1500,
    active: true,
  },
  {
    id: 'm21',
    name: 'Aditya Deshmukh',
    phone: '+91 9822012345',
    joinDate: getRelativeDateStr(-95),
    lastPaidDate: getRelativeDateStr(-33),
    nextDueDate: getRelativeDateStr(-3), // Overdue 3 days
    planType: 'monthly',
    feeAmount: 1000,
    active: true,
  },
  {
    id: 'm22',
    name: 'Meera Iyer',
    phone: '+91 9840012345',
    joinDate: getRelativeDateStr(-190),
    lastPaidDate: getRelativeDateStr(-9),
    nextDueDate: getRelativeDateStr(21), // Paid
    planType: 'monthly',
    feeAmount: 1200,
    active: true,
  },
  {
    id: 'm23',
    name: 'Rakesh Gupta',
    phone: '+91 9810198101',
    joinDate: getRelativeDateStr(-115),
    lastPaidDate: getRelativeDateStr(-40),
    nextDueDate: getRelativeDateStr(-10), // Overdue 10 days
    planType: 'monthly',
    feeAmount: 1000,
    active: true,
  },
  {
    id: 'm24',
    name: 'Bhavna Agarwal',
    phone: '+91 9837012345',
    joinDate: getRelativeDateStr(-80),
    lastPaidDate: getRelativeDateStr(-28),
    nextDueDate: getRelativeDateStr(2), // Due in 2 days
    planType: 'monthly',
    feeAmount: 1000,
    active: true,
  },
  {
    id: 'm25',
    name: 'Sanjay Yadav',
    phone: '+91 9891012345',
    joinDate: getRelativeDateStr(-240),
    lastPaidDate: getRelativeDateStr(-11),
    nextDueDate: getRelativeDateStr(19), // Paid
    planType: 'monthly',
    feeAmount: 1000,
    active: true,
  },
  {
    id: 'm26',
    name: 'Ritu Choudhary',
    phone: '+91 9813012345',
    joinDate: getRelativeDateStr(-175),
    lastPaidDate: getRelativeDateStr(-7),
    nextDueDate: getRelativeDateStr(23), // Paid
    planType: 'monthly',
    feeAmount: 1200,
    active: true,
  },
  {
    id: 'm27',
    name: 'Arjun Reddy',
    phone: '+91 9849012345',
    joinDate: getRelativeDateStr(-105),
    lastPaidDate: getRelativeDateStr(-37),
    nextDueDate: getRelativeDateStr(-7), // Overdue 7 days
    planType: 'monthly',
    feeAmount: 1500,
    notes: 'Personal gym trainer plan',
    active: true,
  },
  {
    id: 'm28',
    name: 'Swati Mishra',
    phone: '+91 9839012345',
    joinDate: getRelativeDateStr(-65),
    lastPaidDate: getRelativeDateStr(-27),
    nextDueDate: getRelativeDateStr(3), // Due in 3 days
    planType: 'monthly',
    feeAmount: 1000,
    active: true,
  },
  {
    id: 'm29',
    name: 'Varun Kapoor',
    phone: '+91 9811098110',
    joinDate: getRelativeDateStr(-260),
    lastPaidDate: getRelativeDateStr(-4),
    nextDueDate: getRelativeDateStr(26), // Paid
    planType: 'monthly',
    feeAmount: 1000,
    active: true,
  },
  {
    id: 'm30',
    name: 'Gaurav Bhatt',
    phone: '+91 9838012345',
    joinDate: getRelativeDateStr(-135),
    lastPaidDate: getRelativeDateStr(-1),
    nextDueDate: getRelativeDateStr(29), // Paid
    planType: 'monthly',
    feeAmount: 1000,
    active: true,
  }
];

export function getStoredMembers(): Member[] {
  if (typeof window === 'undefined') return INITIAL_MEMBERS;
  try {
    const data = localStorage.getItem(MEMBERS_KEY);
    if (!data) {
      localStorage.setItem(MEMBERS_KEY, JSON.stringify(INITIAL_MEMBERS));
      return INITIAL_MEMBERS;
    }
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading members from localStorage:', err);
    return INITIAL_MEMBERS;
  }
}

export function saveMembers(members: Member[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(MEMBERS_KEY, JSON.stringify(members));
  } catch (err) {
    console.error('Error saving members to localStorage:', err);
  }
}

export function getStoredSettings(): GymSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const data = localStorage.getItem(SETTINGS_KEY);
    if (!data) {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(DEFAULT_SETTINGS));
      return DEFAULT_SETTINGS;
    }
    const parsed: GymSettings = { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
    if (parsed.currency === '₹' && parsed.defaultFee < 500) {
      parsed.defaultFee = 1000;
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(parsed));
    }
    return parsed;
  } catch (err) {
    console.error('Error reading settings from localStorage:', err);
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: GymSettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (err) {
    console.error('Error saving settings to localStorage:', err);
  }
}

export function renewMemberPayment(memberId: string): Member[] {
  const members = getStoredMembers();
  const updated = members.map((m) => {
    if (m.id === memberId) {
      const today = getTodayString();
      const newNextDueDate = calculateNextDueDate(m.nextDueDate || today, m.planType);
      return {
        ...m,
        lastPaidDate: today,
        nextDueDate: newNextDueDate,
      };
    }
    return m;
  });
  saveMembers(updated);
  return updated;
}

export function exportDataAsJSON(): string {
  const data = {
    settings: getStoredSettings(),
    members: getStoredMembers(),
    exportedAt: new Date().toISOString(),
    version: '4.0',
  };
  return JSON.stringify(data, null, 2);
}

export function importDataFromJSON(jsonString: string): boolean {
  try {
    const parsed = JSON.parse(jsonString);
    if (parsed.members && Array.isArray(parsed.members)) {
      saveMembers(parsed.members);
    }
    if (parsed.settings) {
      saveSettings(parsed.settings);
    }
    return true;
  } catch (err) {
    console.error('Failed to import JSON data:', err);
    return false;
  }
}

export function resetToDemoData(): Member[] {
  saveMembers(INITIAL_MEMBERS);
  saveSettings(DEFAULT_SETTINGS);
  return INITIAL_MEMBERS;
}
