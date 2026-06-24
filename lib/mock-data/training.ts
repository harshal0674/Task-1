export interface ContentItem {
  id: string;
  title: string;
  type: 'Video' | 'Document' | 'Quiz' | 'Interactive';
  duration: string;
  isCompleted: boolean;
}

export interface TrainingModule {
  id: string;
  title: string;
  category: 'Security' | 'Engineering' | 'Compliance' | 'Culture';
  duration: string;
  dueDate: string;
  isMandatory: boolean;
  progress: number; // 0 to 100
  status: 'Not-started' | 'In-progress' | 'Completed';
  items: ContentItem[];
  hasCertificate: boolean;
  certificateId?: string;
}

export const mockTrainingModules: TrainingModule[] = [
  {
    id: 'trm-1',
    title: 'Global Security & Data Privacy 2026',
    category: 'Security',
    duration: '2 hours',
    dueDate: '2026-07-15',
    isMandatory: true,
    progress: 100,
    status: 'Completed',
    hasCertificate: true,
    certificateId: 'cert-sec-882',
    items: [
      { id: 'tri-1', title: 'Data Encryption Standards', type: 'Video', duration: '15 mins', isCompleted: true },
      { id: 'tri-2', title: 'Phishing Awareness Guide', type: 'Document', duration: '20 mins', isCompleted: true },
      { id: 'tri-3', title: 'HIPAA & GDPR Compliance Quiz', type: 'Quiz', duration: '15 mins', isCompleted: true }
    ]
  },
  {
    id: 'trm-2',
    title: 'Introduction to Next.js App Router',
    category: 'Engineering',
    duration: '4 hours',
    dueDate: '2026-08-30',
    isMandatory: false,
    progress: 33,
    status: 'In-progress',
    hasCertificate: true,
    items: [
      { id: 'tri-4', title: 'React Server Components deep-dive', type: 'Video', duration: '45 mins', isCompleted: true },
      { id: 'tri-5', title: 'Caching & Data Fetching Models', type: 'Document', duration: '30 mins', isCompleted: false },
      { id: 'tri-6', title: 'App Router Knowledge Check', type: 'Quiz', duration: '20 mins', isCompleted: false }
    ]
  },
  {
    id: 'trm-3',
    title: 'Workplace Inclusion and Anti-Harassment',
    category: 'Culture',
    duration: '1.5 hours',
    dueDate: '2026-06-30',
    isMandatory: true,
    progress: 0,
    status: 'Not-started',
    hasCertificate: false,
    items: [
      { id: 'tri-7', title: 'Fostering psychological safety', type: 'Video', duration: '30 mins', isCompleted: false },
      { id: 'tri-8', title: 'Reporting procedures document', type: 'Document', duration: '15 mins', isCompleted: false }
    ]
  },
  {
    id: 'trm-4',
    title: 'Expense & Travel Policy Review',
    category: 'Compliance',
    duration: '45 mins',
    dueDate: '2026-07-31',
    isMandatory: true,
    progress: 100,
    status: 'Completed',
    hasCertificate: false,
    items: [
      { id: 'tri-9', title: 'Expense submission guidelines', type: 'Document', duration: '20 mins', isCompleted: true }
    ]
  }
];
