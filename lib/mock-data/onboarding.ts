export interface OnboardingTask {
  id: string;
  title: string;
  phase: 'Pre-joining' | 'Day-1' | 'Week-1' | 'Week-2' | 'Month-1';
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  assignee: string;
  status: 'Completed' | 'Pending';
}

export interface WelcomeMessage {
  id: string;
  senderName: string;
  senderRole: string;
  message: string;
  avatarUrl: string;
  hasVideo: boolean;
}

export interface RelocationSupport {
  visaStatus: string;
  accommodationDetails: string;
  travelDetails: string;
  localBuddyName: string;
  localBuddyContact: string;
  tickets: Array<{ id: string; subject: string; status: 'Open' | 'Resolved' }>;
}

export interface TeamIntroduction {
  id: string;
  name: string;
  role: string;
  bio: string;
  expertise: string[];
  funFact: string;
  avatarUrl: string;
}

export const mockOnboardingTasks: OnboardingTask[] = [
  {
    id: 'ot-1',
    title: 'Sign offer letter and upload previous payslips',
    phase: 'Pre-joining',
    priority: 'High',
    dueDate: '2026-06-18',
    assignee: 'Rahul Verma',
    status: 'Completed'
  },
  {
    id: 'ot-2',
    title: 'Verify PAN & Aadhar cards',
    phase: 'Pre-joining',
    priority: 'High',
    dueDate: '2026-06-19',
    assignee: 'Sneha Patel (HR)',
    status: 'Completed'
  },
  {
    id: 'ot-3',
    title: 'Collect laptop and workspace accessories',
    phase: 'Day-1',
    priority: 'High',
    dueDate: '2026-06-20',
    assignee: 'Rahul Verma',
    status: 'Completed'
  },
  {
    id: 'ot-4',
    title: 'Complete Global Security & Data Privacy Training',
    phase: 'Week-1',
    priority: 'High',
    dueDate: '2026-06-25',
    assignee: 'Rahul Verma',
    status: 'Pending'
  },
  {
    id: 'ot-5',
    title: 'Fill out W-4 tax declaration inputs',
    phase: 'Week-1',
    priority: 'Medium',
    dueDate: '2026-06-26',
    assignee: 'Rahul Verma',
    status: 'Pending'
  },
  {
    id: 'ot-6',
    title: '1-on-1 align meeting with Arjun Mehta (Manager)',
    phase: 'Week-1',
    priority: 'High',
    dueDate: '2026-06-23',
    assignee: 'Arjun Mehta',
    status: 'Completed'
  },
  {
    id: 'ot-7',
    title: 'Review codebase components and table configurations',
    phase: 'Week-2',
    priority: 'Medium',
    dueDate: '2026-07-02',
    assignee: 'Rahul Verma',
    status: 'Pending'
  },
  {
    id: 'ot-8',
    title: 'Submit first sprint task draft',
    phase: 'Month-1',
    priority: 'Low',
    dueDate: '2026-07-20',
    assignee: 'Rahul Verma',
    status: 'Pending'
  }
];

export const mockWelcomeMessages: WelcomeMessage[] = [
  {
    id: 'wm-1',
    senderName: 'Emily Carter',
    senderRole: 'HR Director - Global',
    message: 'Welcome to the team, Rahul! We are excited to support your design journey here. Check out my welcome video overview!',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    hasVideo: true
  },
  {
    id: 'wm-2',
    senderName: 'Arjun Mehta',
    senderRole: 'Engineering Manager',
    message: 'Hey Rahul! Excited to have you here in Design and Engineering coordination. Looking forward to our collaborative milestones.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    hasVideo: false
  }
];

export const mockRelocationSupport: RelocationSupport = {
  visaStatus: 'Not Required (Local Hire)',
  accommodationDetails: 'Corporate guesthouse booked for 7 days (June 20 - June 27)',
  travelDetails: 'Airport transfer cab arranged on June 20 at 8:00 AM',
  localBuddyName: 'Priya Sharma',
  localBuddyContact: 'priya.sharma@workflow.com',
  tickets: [
    { id: 'tkt-1', subject: 'Laptop charger replacement pin', status: 'Resolved' },
    { id: 'tkt-2', subject: 'Corporate access card biometric issue', status: 'Open' }
  ]
};

export const mockTeamIntroductions: TeamIntroduction[] = [
  {
    id: 'emp-1',
    name: 'Priya Sharma',
    role: 'Senior Frontend Developer',
    bio: 'Codes in React/Next.js and loves coffee and cats.',
    expertise: ['React', 'Next.js', 'CSS'],
    funFact: 'Speaks 4 languages and has visited 12 countries.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
  },
  {
    id: 'emp-5',
    name: 'Sarah Johnson',
    role: 'Cloud Engineer',
    bio: 'DevOps wizard in charge of automated deployments and serverless architecture.',
    expertise: ['Terraform', 'GCP', 'Kubernetes'],
    funFact: 'Plays drums in a weekend jazz garage band.',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150'
  }
];
