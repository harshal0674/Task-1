export interface Contribution {
  id: string;
  employeeId: string;
  employeeName: string;
  project: string;
  description: string;
  hours: number;
  date: string;
}

export const mockContributions: Contribution[] = [
  {
    id: 'con-1',
    employeeId: 'emp-1',
    employeeName: 'Priya Sharma',
    project: 'WorkFlow HRMS Scaffolding',
    description: 'Developed layout modules, BottomNav and RBAC contexts',
    hours: 16,
    date: '2026-06-22'
  },
  {
    id: 'con-2',
    employeeId: 'emp-1',
    employeeName: 'Priya Sharma',
    project: 'WorkFlow HRMS Scaffolding',
    description: 'Wrote mock data structures and UI interfaces',
    hours: 8,
    date: '2026-06-23'
  },
  {
    id: 'con-3',
    employeeId: 'emp-5',
    employeeName: 'Sarah Johnson',
    project: 'Cloud Automation System',
    description: 'Set up Terraform state storage and bucket roles',
    hours: 12,
    date: '2026-06-22'
  },
  {
    id: 'con-4',
    employeeId: 'emp-2',
    employeeName: 'Arjun Mehta',
    project: 'Engineering Architecture Alignment',
    description: 'Mentored frontend developer on state management rules',
    hours: 4,
    date: '2026-06-23'
  },
  {
    id: 'con-5',
    employeeId: 'emp-1',
    employeeName: 'Priya Sharma',
    project: 'Shared UI Refactoring',
    description: 'Fixed tailwind flex grids inside responsive dashboards',
    hours: 6,
    date: '2026-06-21'
  }
];

export const mockProjects = [
  'WorkFlow HRMS Scaffolding',
  'Cloud Automation System',
  'Shared UI Refactoring',
  'Engineering Architecture Alignment',
  'Customer Support API'
];
