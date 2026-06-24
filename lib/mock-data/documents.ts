export interface CompanyDocument {
  id: string;
  name: string;
  category: 'Policy' | 'Onboarding' | 'Forms';
  publishDate: string;
  downloadUrl: string;
}

export interface UserDocument {
  id: string;
  employeeId: string;
  name: string;
  type: 'ID Proof' | 'Tax Form' | 'Education Certificate' | 'Previous Employment';
  uploadDate: string;
  status: 'Verified' | 'Pending' | 'Expired' | 'Rejected';
  fileSize: string;
}

export const mockCompanyDocuments: CompanyDocument[] = [
  {
    id: 'cd-1',
    name: 'WorkFlow Global Employee Handbook 2026',
    category: 'Policy',
    publishDate: '2026-01-01',
    downloadUrl: '#'
  },
  {
    id: 'cd-2',
    name: 'Leave Policy and Holiday Calendar 2026',
    category: 'Policy',
    publishDate: '2026-01-01',
    downloadUrl: '#'
  },
  {
    id: 'cd-3',
    name: 'Travel & Expense Reimbursement Policy',
    category: 'Policy',
    publishDate: '2025-10-15',
    downloadUrl: '#'
  },
  {
    id: 'cd-4',
    name: 'Standard Operating W-4 Compliance Form',
    category: 'Forms',
    publishDate: '2026-02-12',
    downloadUrl: '#'
  }
];

export const mockUserDocuments: UserDocument[] = [
  {
    id: 'ud-1',
    employeeId: 'emp-1',
    name: 'Aadhar_Card_Priya.pdf',
    type: 'ID Proof',
    uploadDate: '2023-04-10',
    status: 'Verified',
    fileSize: '1.2 MB'
  },
  {
    id: 'ud-2',
    employeeId: 'emp-1',
    name: 'PAN_Card_Priya.pdf',
    type: 'ID Proof',
    uploadDate: '2023-04-10',
    status: 'Verified',
    fileSize: '890 KB'
  },
  {
    id: 'ud-3',
    employeeId: 'emp-1',
    name: 'Form_16_FY25.pdf',
    type: 'Tax Form',
    uploadDate: '2025-06-15',
    status: 'Verified',
    fileSize: '2.4 MB'
  },
  {
    id: 'ud-4',
    employeeId: 'emp-1',
    name: 'Degree_Certificate_Frontend.pdf',
    type: 'Education Certificate',
    uploadDate: '2023-04-12',
    status: 'Verified',
    fileSize: '3.1 MB'
  },
  {
    id: 'ud-5',
    employeeId: 'emp-4',
    name: 'Passport_Rahul.pdf',
    type: 'ID Proof',
    uploadDate: '2026-06-21',
    status: 'Pending',
    fileSize: '4.2 MB'
  }
];
