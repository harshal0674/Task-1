export type KudosCategory = 'excellence' | 'team-player' | 'innovation' | 'leadership' | 'customer-focus';

export interface Recognition {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  recipientId: string;
  recipientName: string;
  recipientAvatar: string;
  category: KudosCategory;
  message: string;
  isPublic: boolean;
  likes: number;
  commentsCount: number;
  date: string;
  likedBy: string[]; // employeeIds who liked it
}

export interface EarnedCertificate {
  id: string;
  employeeId: string;
  title: string;
  description: string;
  category: KudosCategory | 'training';
  issuer: string;
  issueDate: string;
  certificateCode: string;
}

export const mockCategories: Array<{ id: KudosCategory; label: string; color: string }> = [
  { id: 'excellence', label: 'Excellence', color: 'bg-primary' },
  { id: 'team-player', label: 'Team Player', color: 'bg-success' },
  { id: 'innovation', label: 'Innovation', color: 'bg-secondary' },
  { id: 'leadership', label: 'Leadership', color: 'bg-warning' },
  { id: 'customer-focus', label: 'Customer Focus', color: 'bg-accent' }
];

export const mockRecognitions: Recognition[] = [
  {
    id: 'rec-1',
    senderId: 'emp-2',
    senderName: 'Arjun Mehta',
    senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    recipientId: 'emp-1',
    recipientName: 'Priya Sharma',
    recipientAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    category: 'excellence',
    message: 'Thanks Priya for single-handedly resolving the layout bugs in the nextjs boiler plate and optimizing CSS components. Remarkable effort!',
    isPublic: true,
    likes: 8,
    commentsCount: 2,
    date: '2026-06-22',
    likedBy: ['emp-3', 'emp-5', 'emp-6']
  },
  {
    id: 'rec-2',
    senderId: 'emp-5',
    senderName: 'Sarah Johnson',
    senderAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    recipientId: 'emp-6',
    recipientName: 'Michael Davis',
    recipientAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    category: 'leadership',
    message: 'Great guidance on cloud migration budgeting. Highly appreciate how you support team scalability decisions.',
    isPublic: true,
    likes: 4,
    commentsCount: 0,
    date: '2026-06-21',
    likedBy: ['emp-8']
  },
  {
    id: 'rec-3',
    senderId: 'emp-1',
    senderName: 'Priya Sharma',
    senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    recipientId: 'emp-5',
    recipientName: 'Sarah Johnson',
    recipientAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    category: 'team-player',
    message: 'Sarah set up direct environment variables for my docker integration in minutes. Absolute lifesaver!',
    isPublic: true,
    likes: 6,
    commentsCount: 1,
    date: '2026-06-23',
    likedBy: ['emp-1', 'emp-2']
  }
];

export const mockCertificates: EarnedCertificate[] = [
  {
    id: 'cert-1',
    employeeId: 'emp-1',
    title: 'Excellence in Frontend Architecture',
    description: 'Awarded for shipping highly optimized responsive Next.js apps with minimal styling errors.',
    category: 'excellence',
    issuer: 'Engineering Leadership Council',
    issueDate: '2026-05-15',
    certificateCode: 'CERT-FE-9912'
  },
  {
    id: 'cert-2',
    employeeId: 'emp-1',
    title: 'Global Security Compliance Certificate',
    description: 'Successfully completed training and quiz on global data compliance rules.',
    category: 'training',
    issuer: 'WorkFlow Academy & Legal Team',
    issueDate: '2026-06-15',
    certificateCode: 'cert-sec-882'
  }
];
