export type Role = 'employee' | 'manager' | 'hr' | 'admin';

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: Role;
  department: string;
  designation: string;
  country: string;
  currency: string;
  salary: number;
  managerId?: string;
  joiningDate: string;
  status: 'Active' | 'Onboarding' | 'Terminated';
  avatarUrl: string;
  skills: string[];
  noticePeriodDays: number;
  expectedNoticePeriodDays?: number;
}

export const mockEmployees: Employee[] = [
  {
    id: 'emp-1',
    name: 'Priya Sharma',
    email: 'priya.sharma@workflow.com',
    role: 'employee',
    department: 'Engineering',
    designation: 'Senior Frontend Developer',
    country: 'India',
    currency: 'INR',
    salary: 1800000,
    managerId: 'emp-2',
    joiningDate: '2023-04-15',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux'],
    noticePeriodDays: 60
  },
  {
    id: 'emp-2',
    name: 'Arjun Mehta',
    email: 'arjun.mehta@workflow.com',
    role: 'manager',
    department: 'Engineering',
    designation: 'Engineering Manager',
    country: 'India',
    currency: 'INR',
    salary: 3200000,
    managerId: 'emp-8',
    joiningDate: '2021-02-10',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    skills: ['Agile', 'System Design', 'Node.js', 'AWS', 'Team Management'],
    noticePeriodDays: 90
  },
  {
    id: 'emp-3',
    name: 'Sneha Patel',
    email: 'sneha.patel@workflow.com',
    role: 'hr',
    department: 'People Operations',
    designation: 'HR Lead - APAC',
    country: 'India',
    currency: 'INR',
    salary: 1500000,
    managerId: 'emp-8',
    joiningDate: '2022-09-01',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    skills: ['Talent Acquisition', 'Employee Engagement', 'HR Policy', 'Conflict Resolution'],
    noticePeriodDays: 30
  },
  {
    id: 'emp-4',
    name: 'Rahul Verma',
    email: 'rahul.verma@workflow.com',
    role: 'employee',
    department: 'Product Management',
    designation: 'Product Designer',
    country: 'India',
    currency: 'INR',
    salary: 1400000,
    managerId: 'emp-6',
    joiningDate: '2026-06-20', // Joining recently - onboarding case
    status: 'Onboarding',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    skills: ['Figma', 'UI/UX Design', 'User Research', 'Prototyping'],
    noticePeriodDays: 30
  },
  {
    id: 'emp-5',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@workflow.com',
    role: 'employee',
    department: 'Engineering',
    designation: 'Cloud Engineer',
    country: 'United States',
    currency: 'USD',
    salary: 135000,
    managerId: 'emp-6',
    joiningDate: '2024-01-20',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    skills: ['Terraform', 'Kubernetes', 'Docker', 'GCP', 'Go'],
    noticePeriodDays: 14
  },
  {
    id: 'emp-6',
    name: 'Michael Davis',
    email: 'michael.davis@workflow.com',
    role: 'manager',
    department: 'Engineering',
    designation: 'Director of Cloud Systems',
    country: 'United States',
    currency: 'USD',
    salary: 195000,
    managerId: 'emp-8',
    joiningDate: '2020-07-15',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    skills: ['Cloud Architecture', 'Budgeting', 'Executive Leadership', 'Strategic Planning'],
    noticePeriodDays: 30
  },
  {
    id: 'emp-7',
    name: 'Emily Carter',
    email: 'emily.carter@workflow.com',
    role: 'hr',
    department: 'People Operations',
    designation: 'HR Director - Global',
    country: 'United States',
    currency: 'USD',
    salary: 110000,
    managerId: 'emp-8',
    joiningDate: '2023-11-01',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    skills: ['International HR', 'Compliance', 'HRIS Systems', 'Compensation & Benefits'],
    noticePeriodDays: 30
  },
  {
    id: 'emp-8',
    name: 'James Wilson',
    email: 'james.wilson@workflow.com',
    role: 'admin',
    department: 'Operations',
    designation: 'Chief Operating Officer & Admin',
    country: 'United States',
    currency: 'USD',
    salary: 260000,
    joiningDate: '2019-01-10',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    skills: ['Business Strategy', 'Global Operations', 'Regulatory Compliance', 'Executive Leadership'],
    noticePeriodDays: 90
  }
];
