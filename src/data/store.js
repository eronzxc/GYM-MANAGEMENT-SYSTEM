// ============================================================
// store.js — SHARED DATA STORE
// Ito ang "utak" ng buong system.
// Lahat ng components ay nagba-borrow ng data dito.
// ============================================================

export const members = [
  { id: 1, fname: 'Marco',  lname: 'Santos', email: 'marco@email.com', phone: '09171234567', plan: 'Monthly',   start: '2025-06-01', expiry: '2026-07-01' },
  { id: 2, fname: 'Lea',    lname: 'Reyes',  email: 'lea@email.com',   phone: '09182345678', plan: 'Annual',    start: '2025-01-01', expiry: '2026-01-01' },
  { id: 3, fname: 'Bong',   lname: 'Cruz',   email: 'bong@email.com',  phone: '09193456789', plan: 'Monthly',   start: '2025-05-01', expiry: '2026-06-17' },
  { id: 4, fname: 'Ana',    lname: 'Lim',    email: 'ana@email.com',   phone: '09204567890', plan: 'Quarterly', start: '2025-03-01', expiry: '2026-06-01' },
];

export const attendance = [
  { memberId: 1, name: 'Marco Santos', time: '6:02 AM' },
  { memberId: 2, name: 'Lea Reyes',    time: '7:15 AM' },
];

export const payments = [
  { member: 'Marco Santos', plan: 'Monthly',   amount: 1500,  date: '2026-06-01' },
  { member: 'Lea Reyes',    plan: 'Annual',    amount: 14000, date: '2026-01-01' },
  { member: 'Bong Cruz',    plan: 'Monthly',   amount: 1500,  date: '2026-06-01' },
  { member: 'Ana Lim',      plan: 'Quarterly', amount: 4000,  date: '2026-03-01' },
];

export const classes = [
  { name: 'Morning Zumba', trainer: 'Coach Rica', day: 'Monday',    time: '6:00 AM',  capacity: 25, enrolled: 18 },
  { name: 'Powerlifting',  trainer: 'Coach Jun',  day: 'Tuesday',   time: '5:00 PM',  capacity: 15, enrolled: 12 },
  { name: 'Yoga Flow',     trainer: 'Coach Mia',  day: 'Wednesday', time: '7:00 AM',  capacity: 20, enrolled: 8  },
  { name: 'Boxing Basics', trainer: 'Coach Nico', day: 'Thursday',  time: '6:00 PM',  capacity: 12, enrolled: 11 },
  { name: 'HIIT Circuit',  trainer: 'Coach Ara',  day: 'Friday',    time: '5:30 AM',  capacity: 20, enrolled: 20 },
  { name: 'Spin Class',    trainer: 'Coach Ben',  day: 'Saturday',  time: '8:00 AM',  capacity: 18, enrolled: 14 },
];

// ============================================================
// PLAN CONFIG — prices at durations ng bawat membership plan
// ============================================================
export const PLANS = {
  Monthly:   { price: 1500,  months: 1  },
  Quarterly: { price: 4000,  months: 3  },
  Annual:    { price: 14000, months: 12 },
};

// ============================================================
// UTILITY FUNCTIONS — helper functions na ginagamit sa lahat
// ============================================================

// Tsek kung active pa ang membership
export function getMemberStatus(expiry) {
  return new Date(expiry) >= new Date() ? 'active' : 'expired';
}

// Compute expiry date base sa plan at start date
export function computeExpiry(startDate, plan) {
  const date = new Date(startDate);
  date.setMonth(date.getMonth() + PLANS[plan].months);
  return date.toISOString().split('T')[0];
}

// Format date para mas maganda sa display
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-PH', {
    month: 'short', day: 'numeric', year: 'numeric'
  });
}

// Format peso amount
export function formatPeso(amount) {
  return '₱' + Number(amount).toLocaleString();
}

// Kumuha ng current time string
export function getCurrentTime() {
  return new Date().toLocaleTimeString('en-PH', {
    hour: '2-digit', minute: '2-digit'
  });
}
