export interface ExpenseItem {
  id: string;
  category: 'Travel' | 'Meals' | 'Software' | 'Office Supplies' | 'Others';
  amount: number;
  date: string;
  receiptName?: string;
}

export interface ExpenseReport {
  id: string;
  employeeId: string;
  employeeName: string;
  title: string;
  items: ExpenseItem[];
  totalAmount: number;
  currency: string;
  submittedDate: string;
  status: 'Draft' | 'Submitted' | 'Approved' | 'Rejected' | 'Paid';
  payoutDate?: string;
  managerComment?: string;
}

export const mockExpenseReports: ExpenseReport[] = [
  {
    id: 'exp-1',
    employeeId: 'emp-1',
    employeeName: 'Priya Sharma',
    title: 'Client Meet & Travel - Mumbai',
    totalAmount: 12500,
    currency: 'INR',
    submittedDate: '2026-06-15',
    status: 'Paid',
    payoutDate: '2026-06-25',
    items: [
      { id: 'exi-1', category: 'Travel', amount: 8500, date: '2026-06-12', receiptName: 'flight_ticket.pdf' },
      { id: 'exi-2', category: 'Meals', amount: 4000, date: '2026-06-13', receiptName: 'client_dinner_receipt.jpg' }
    ]
  },
  {
    id: 'exp-2',
    employeeId: 'emp-1',
    employeeName: 'Priya Sharma',
    title: 'Home Office Tech Setup Upgrade',
    totalAmount: 6400,
    currency: 'INR',
    submittedDate: '2026-06-22',
    status: 'Submitted',
    items: [
      { id: 'exi-3', category: 'Office Supplies', amount: 6400, date: '2026-06-20', receiptName: 'ergonomic_chair_invoice.pdf' }
    ]
  },
  {
    id: 'exp-3',
    employeeId: 'emp-5',
    employeeName: 'Sarah Johnson',
    title: 'Cloud DevOps Training Course',
    totalAmount: 450,
    currency: 'USD',
    submittedDate: '2026-06-10',
    status: 'Approved',
    payoutDate: '2026-06-30',
    managerComment: 'Approved, training budget was pre-allocated.',
    items: [
      { id: 'exi-4', category: 'Software', amount: 450, date: '2026-06-08', receiptName: 'udemy_receipt.png' }
    ]
  },
  {
    id: 'exp-4',
    employeeId: 'emp-4',
    employeeName: 'Rahul Verma',
    title: 'UX Figma Plugin Subscription',
    totalAmount: 120,
    currency: 'INR', // wait, India employee, so let's say 9000 INR
    submittedDate: '2026-06-22',
    status: 'Submitted',
    items: [
      { id: 'exi-5', category: 'Software', amount: 9000, date: '2026-06-21', receiptName: 'figma_plugin.png' }
    ]
  }
];
