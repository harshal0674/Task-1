export interface JobPosting {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Contract' | 'Remote';
  experience: string;
  status: 'Open' | 'Closed' | 'Draft';
  applicantCount: number;
  shortlistedCount: number;
  interviewingCount: number;
}

export type CandidateStatus = 
  | 'new' 
  | 'screening' 
  | 'shortlisted' 
  | 'interview-scheduled' 
  | 'interviewed' 
  | 'offer-extended' 
  | 'hired' 
  | 'rejected';

export interface Candidate {
  id: string;
  jobId: string;
  jobTitle: string;
  name: string;
  email: string;
  skills: string[];
  experienceYears: number;
  currentSalary: string;
  expectedSalary: string;
  noticePeriodDays: number;
  rating: number; // 1-5
  notes: string;
  status: CandidateStatus;
  interviewTime?: string;
}

export const mockJobPostings: JobPosting[] = [
  {
    id: 'job-1',
    title: 'Senior Frontend Engineer - Next.js',
    department: 'Engineering',
    location: 'Bangalore, India / Remote',
    type: 'Full-time',
    experience: '5-8 Years',
    status: 'Open',
    applicantCount: 24,
    shortlistedCount: 6,
    interviewingCount: 3
  },
  {
    id: 'job-2',
    title: 'Security Operations Engineer',
    department: 'Engineering',
    location: 'San Francisco, US',
    type: 'Full-time',
    experience: '3-5 Years',
    status: 'Open',
    applicantCount: 14,
    shortlistedCount: 4,
    interviewingCount: 2
  },
  {
    id: 'job-3',
    title: 'HR Generalist - APAC',
    department: 'People Operations',
    location: 'Delhi NCR, India',
    type: 'Full-time',
    experience: '2-4 Years',
    status: 'Open',
    applicantCount: 38,
    shortlistedCount: 8,
    interviewingCount: 4
  },
  {
    id: 'job-4',
    title: 'Senior Product Designer',
    department: 'Design',
    location: 'Remote (US/APAC)',
    type: 'Contract',
    experience: '6+ Years',
    status: 'Draft',
    applicantCount: 0,
    shortlistedCount: 0,
    interviewingCount: 0
  }
];

export const mockCandidates: Candidate[] = [
  {
    id: 'cand-1',
    jobId: 'job-1',
    jobTitle: 'Senior Frontend Engineer - Next.js',
    name: 'Vikram Singh',
    email: 'vikram.singh@gmail.com',
    skills: ['React', 'Next.js', 'Redux', 'TypeScript'],
    experienceYears: 6,
    currentSalary: '₹14,00,000',
    expectedSalary: '₹18,00,000',
    noticePeriodDays: 30,
    rating: 4.5,
    notes: 'Excellent grasp of rendering strategies in Next.js 14/15. Handled complex setups.',
    status: 'interview-scheduled',
    interviewTime: '2026-06-25 11:00 AM'
  },
  {
    id: 'cand-2',
    jobId: 'job-1',
    jobTitle: 'Senior Frontend Engineer - Next.js',
    name: 'Kavita Rao',
    email: 'kavita.rao@outlook.com',
    skills: ['React', 'JavaScript', 'Tailwind CSS'],
    experienceYears: 5,
    currentSalary: '₹12,00,000',
    expectedSalary: '₹15,00,000',
    noticePeriodDays: 60,
    rating: 3.8,
    notes: 'Strong in CSS, but needs improvement in TypeScript typings.',
    status: 'screening'
  },
  {
    id: 'cand-3',
    jobId: 'job-2',
    jobTitle: 'Security Operations Engineer',
    name: 'Robert Vance',
    email: 'robert.vance@yahoo.com',
    skills: ['AWS Security', 'Penetration Testing', 'SIEM'],
    experienceYears: 4,
    currentSalary: '$115,000',
    expectedSalary: '$130,000',
    noticePeriodDays: 14,
    rating: 4.8,
    notes: 'Certified OSCP. Demonstrated strong threat identification skills during technical round.',
    status: 'offer-extended'
  },
  {
    id: 'cand-4',
    jobId: 'job-3',
    jobTitle: 'HR Generalist - APAC',
    name: 'Meera Nair',
    email: 'meera.nair@live.com',
    skills: ['Compliance', 'Onboarding', 'Payroll Operations'],
    experienceYears: 3,
    currentSalary: '₹8,00,000',
    expectedSalary: '₹10,50,000',
    noticePeriodDays: 30,
    rating: 4.0,
    notes: 'Experienced with PF/ESI rules in India. Good communication and employee rapport.',
    status: 'interviewed'
  },
  {
    id: 'cand-5',
    jobId: 'job-1',
    jobTitle: 'Senior Frontend Engineer - Next.js',
    name: 'Amit Patel',
    email: 'amit.patel@gmail.com',
    skills: ['React', 'Next.js', 'GraphQL'],
    experienceYears: 7,
    currentSalary: '₹16,00,000',
    expectedSalary: '₹20,00,000',
    noticePeriodDays: 90,
    rating: 4.6,
    notes: 'Solid candidate. However, notice period of 90 days is slightly high.',
    status: 'shortlisted'
  }
];
