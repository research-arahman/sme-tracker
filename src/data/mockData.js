// ---------------------------------------------------------------------------
// mockData.js
// Seed data for the demo. Replace this module with Supabase queries when
// you connect a real backend (see README for instructions).
// ---------------------------------------------------------------------------

export const STAFF = ['Rahim', 'Nadia', 'Karim', 'Sadia'];

export const SECTORS = [
  'Retail',
  'F&B',
  'Garments',
  'RMG Trading',
  'IT Services',
  'Healthcare',
  'Education',
  'Logistics',
  'Financial Services',
];

// Initial tasks shown when the app first loads
export const initialTasks = [
  {
    id: 1,
    title: 'Prepare Q2 financial report',
    assignee: 'Rahim',
    deadline: '2026-06-15',
    completed: false,
  },
  {
    id: 2,
    title: 'Follow up with Dhaka Fabrics export order',
    assignee: 'Nadia',
    deadline: '2026-06-10',
    completed: false,
  },
  {
    id: 3,
    title: 'Update website product catalogue',
    assignee: 'Karim',
    deadline: '2026-05-30',
    completed: true,
  },
  {
    id: 4,
    title: 'Send invoice to Green Valley Foods',
    assignee: 'Sadia',
    deadline: '2026-06-08',
    completed: false,
  },
  // RMG / garments sector
  {
    id: 5,
    title: 'Draft woven fabric compliance checklist for EU buyer',
    assignee: 'Rahim',
    deadline: '2026-06-05',   // overdue — shows red highlight in demo
    completed: false,
  },
  {
    id: 6,
    title: 'Confirm shipment schedule with Chittagong freight agent',
    assignee: 'Nadia',
    deadline: '2026-06-18',
    completed: false,
  },
  // Retail sector
  {
    id: 7,
    title: 'Reorder Eid stock from Narsingdi suppliers',
    assignee: 'Karim',
    deadline: '2026-06-04',   // overdue — shows red highlight in demo
    completed: false,
  },
  {
    id: 8,
    title: 'Set up bKash payment link for online orders',
    assignee: 'Sadia',
    deadline: '2026-06-22',
    completed: false,
  },
  // Services / IT sector
  {
    id: 9,
    title: 'Renew SSL certificate for client portal',
    assignee: 'Karim',
    deadline: '2026-06-30',
    completed: false,
  },
  {
    id: 10,
    title: 'Onboard Meghna Agro to payroll software',
    assignee: 'Rahim',
    deadline: '2026-05-28',
    completed: true,
  },
  {
    id: 11,
    title: 'Send NDA to Bengal Pharma procurement team',
    assignee: 'Nadia',
    deadline: '2026-06-11',
    completed: false,
  },
  {
    id: 12,
    title: 'Prepare demo deck for SmartBiz onboarding session',
    assignee: 'Sadia',
    deadline: '2026-06-09',
    completed: true,
  },
];

// Initial clients shown when the app first loads
export const initialClients = [
  {
    id: 1,
    name: 'Dhaka Fabrics Ltd.',
    sector: 'Garments',
    contact: 'khalid@dhakafabrics.com',
    followUp: '2026-06-12',
  },
  {
    id: 2,
    name: 'Green Valley Foods',
    sector: 'F&B',
    contact: 'info@greenvalley.bd',
    followUp: '2026-06-20',
  },
  {
    id: 3,
    name: 'SwiftLog BD',
    sector: 'Logistics',
    contact: 'ops@swiftlog.com.bd',
    followUp: '2026-07-01',
  },
  // RMG trading
  {
    id: 4,
    name: 'Bengal Knitwear Exports',
    sector: 'RMG Trading',
    contact: 'export@bengalknitwear.com.bd',
    followUp: '2026-06-07',   // overdue — highlights in demo
  },
  {
    id: 5,
    name: 'Padma Woven Mills',
    sector: 'Garments',
    contact: 'procurement@padmawoven.bd',
    followUp: '2026-06-25',
  },
  // Retail
  {
    id: 6,
    name: 'Ruposhi Retail Chain',
    sector: 'Retail',
    contact: 'manager@ruposhi.com.bd',
    followUp: '2026-06-05',   // overdue — highlights in demo
  },
  // Services
  {
    id: 7,
    name: 'Bengal Pharma Distributors',
    sector: 'Healthcare',
    contact: 'procurement@bengalpharma.bd',
    followUp: '2026-06-17',
  },
  {
    id: 8,
    name: 'Meghna Agro Processing',
    sector: 'F&B',
    contact: 'md@meghnaagro.com.bd',
    followUp: '2026-07-10',
  },
];
