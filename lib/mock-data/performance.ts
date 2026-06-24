export interface KeyResult {
  id: string;
  title: string;
  target: number;
  current: number;
  unit: string;
}

export interface OKR {
  id: string;
  employeeId: string;
  objective: string;
  progress: number;
  keyResults: KeyResult[];
}

export interface Goal {
  id: string;
  employeeId: string;
  title: string;
  type: 'Individual' | 'Departmental' | 'Company';
  target: string;
  current: string;
  progress: number;
  dueDate: string;
}

export interface PerformanceReview {
  id: string;
  employeeId: string;
  employeeName: string;
  cycle: string; // e.g. "Q2 2026"
  rating: number; // 1 to 5 scale
  status: 'Draft' | 'Submitted' | 'Reviewed' | 'Completed' | 'Onboarding';
  selfRating?: number;
  selfComment?: string;
  managerRating?: number;
  managerComment?: string;
}

export const mockOKRs: OKR[] = [
  {
    id: 'okr-1',
    employeeId: 'emp-1',
    objective: 'Revamp nextjs-boilerplate core performance metrics',
    progress: 75,
    keyResults: [
      { id: 'kr-1', title: 'Reduce LCP to less than 1.5s', target: 100, current: 80, unit: '%' },
      { id: 'kr-2', title: 'Achieve 95+ lighthouse score on mobile pages', target: 95, current: 90, unit: 'score' },
      { id: 'kr-3', title: 'Deploy next-gen caching strategy across 10 core routes', target: 10, current: 7, unit: 'routes' }
    ]
  },
  {
    id: 'okr-2',
    employeeId: 'emp-5',
    objective: 'Improve Infrastructure CI/CD automation efficiency',
    progress: 55,
    keyResults: [
      { id: 'kr-4', title: 'Optimize docker build pipelines by 30%', target: 30, current: 15, unit: '%' },
      { id: 'kr-5', title: 'Automate W-4 tax routing testing runs', target: 100, current: 60, unit: '%' }
    ]
  }
];

export const mockGoals: Goal[] = [
  {
    id: 'goal-1',
    employeeId: 'emp-1',
    title: 'Acquire Next.js App Router Certification',
    type: 'Individual',
    target: '100% Completed',
    current: '80% Course Done',
    progress: 80,
    dueDate: '2026-07-31'
  },
  {
    id: 'goal-2',
    employeeId: 'emp-1',
    title: 'Lead Frontend component reuse initiative',
    type: 'Departmental',
    target: '5 Shared Modules',
    current: '4 Modules Created',
    progress: 80,
    dueDate: '2026-09-30'
  },
  {
    id: 'goal-3',
    employeeId: 'emp-5',
    title: 'Migrate legacy build tooling to SWC',
    type: 'Individual',
    target: 'All projects migrated',
    current: 'Planning Phase',
    progress: 10,
    dueDate: '2026-08-15'
  }
];

export const mockPerformanceReviews: PerformanceReview[] = [
  {
    id: 'pr-1',
    employeeId: 'emp-1',
    employeeName: 'Priya Sharma',
    cycle: 'Q1 2026',
    rating: 4.5,
    status: 'Completed',
    selfRating: 4.0,
    selfComment: 'Successfully shipped main frontend UI modules. Continued focus on test coverages.',
    managerRating: 4.5,
    managerComment: 'Priya has been stellar. Her contribution to core boilerplates is highly valued.'
  },
  {
    id: 'pr-2',
    employeeId: 'emp-1',
    employeeName: 'Priya Sharma',
    cycle: 'Q2 2026',
    rating: 0,
    status: 'Draft',
    selfRating: undefined,
    selfComment: ''
  },
  {
    id: 'pr-3',
    employeeId: 'emp-5',
    employeeName: 'Sarah Johnson',
    cycle: 'Q1 2026',
    rating: 4.2,
    status: 'Completed',
    selfRating: 4.0,
    selfComment: 'Maintained cloud availability above SLA limits.',
    managerRating: 4.2,
    managerComment: 'Great cloud support. Sarah manages deployments efficiently.'
  },
  {
    id: 'pr-4',
    employeeId: 'emp-4',
    employeeName: 'Rahul Verma',
    cycle: 'Q2 2026',
    rating: 0,
    status: 'Onboarding', // Under onboarding review
    selfRating: undefined
  }
];
