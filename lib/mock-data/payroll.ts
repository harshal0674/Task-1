export interface TaxDeduction {
  label: string;
  amount: number;
}

export interface Payslip {
  id: string;
  employeeId: string;
  employeeName: string;
  month: string; // e.g. "May 2026"
  currency: string;
  grossSalary: number;
  earnings: Array<{ label: string; amount: number }>;
  deductions: TaxDeduction[];
  netSalary: number;
  status: 'Paid' | 'Processed' | 'On Hold';
}

export interface ComplianceStatus {
  id: string;
  name: string;
  region: 'India' | 'US';
  status: 'Healthy' | 'Action Required' | 'Warning';
  lastFilingDate: string;
  coveragePercent: number;
}

export const mockPayslips: Record<string, Payslip[]> = {
  'emp-1': [
    {
      id: 'pay-1',
      employeeId: 'emp-1',
      employeeName: 'Priya Sharma',
      month: 'May 2026',
      currency: 'INR',
      grossSalary: 150000,
      earnings: [
        { label: 'Basic Salary', amount: 75000 },
        { label: 'House Rent Allowance (HRA)', amount: 37500 },
        { label: 'Special Allowance', amount: 37500 }
      ],
      deductions: [
        { label: 'Provident Fund (PF) 12%', amount: 9000 },
        { label: 'Professional Tax', amount: 200 },
        { label: 'Tax Deducted at Source (TDS)', amount: 12500 }
      ],
      netSalary: 128300,
      status: 'Paid'
    },
    {
      id: 'pay-2',
      employeeId: 'emp-1',
      employeeName: 'Priya Sharma',
      month: 'April 2026',
      currency: 'INR',
      grossSalary: 150000,
      earnings: [
        { label: 'Basic Salary', amount: 75000 },
        { label: 'House Rent Allowance (HRA)', amount: 37500 },
        { label: 'Special Allowance', amount: 37500 }
      ],
      deductions: [
        { label: 'Provident Fund (PF) 12%', amount: 9000 },
        { label: 'Professional Tax', amount: 200 },
        { label: 'Tax Deducted at Source (TDS)', amount: 12500 }
      ],
      netSalary: 128300,
      status: 'Paid'
    }
  ],
  'emp-5': [
    {
      id: 'pay-3',
      employeeId: 'emp-5',
      employeeName: 'Sarah Johnson',
      month: 'May 2026',
      currency: 'USD',
      grossSalary: 11250,
      earnings: [
        { label: 'Base Salary', amount: 10000 },
        { label: 'Performance Bonus', amount: 1250 }
      ],
      deductions: [
        { label: 'Federal Income Tax', amount: 1450 },
        { label: 'State Tax (CA)', amount: 680 },
        { label: 'Social Security & Medicare', amount: 860 },
        { label: '401(k) Contribution (6%)', amount: 675 }
      ],
      netSalary: 7585,
      status: 'Paid'
    }
  ]
};

export const mockComplianceRecords: ComplianceStatus[] = [
  {
    id: 'comp-1',
    name: 'Provident Fund (PF) Filing',
    region: 'India',
    status: 'Healthy',
    lastFilingDate: '2026-06-15',
    coveragePercent: 100
  },
  {
    id: 'comp-2',
    name: 'TDS (Quarterly Return)',
    region: 'India',
    status: 'Healthy',
    lastFilingDate: '2026-05-30',
    coveragePercent: 100
  },
  {
    id: 'comp-3',
    name: 'Federal Tax W-2 Filing',
    region: 'US',
    status: 'Healthy',
    lastFilingDate: '2026-04-15',
    coveragePercent: 100
  },
  {
    id: 'comp-4',
    name: 'State Unemployment Insurance (SUI)',
    region: 'US',
    status: 'Action Required',
    lastFilingDate: '2026-03-31',
    coveragePercent: 95
  }
];
