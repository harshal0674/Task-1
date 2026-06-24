export interface Announcement {
  id: string;
  title: string;
  category: 'Policy' | 'Culture' | 'System' | 'Event';
  priority: 'High' | 'Medium' | 'Low';
  content: string;
  publishedDate: string;
  expiryDate?: string;
  scope: 'Global' | 'Department' | 'Location';
  targetDetail?: string; // e.g. "Engineering" or "India"
  viewsCount: number;
  likesCount: number;
  acknowledgments: string[]; // employeeIds who acknowledged
  requiresAcknowledgment: boolean;
  attachmentName?: string;
}

export const mockAnnouncements: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Updated Global Travel & Expense Policy 2026',
    category: 'Policy',
    priority: 'High',
    content: 'Please note that the per diem rates for international client visits have been updated. All submissions must use the new template starting July 1, 2026. Document attached in resources section.',
    publishedDate: '2026-06-20',
    expiryDate: '2026-07-31',
    scope: 'Global',
    viewsCount: 42,
    likesCount: 5,
    acknowledgments: ['emp-2', 'emp-6'],
    requiresAcknowledgment: true,
    attachmentName: 'Travel_Policy_v4.2.pdf'
  },
  {
    id: 'ann-2',
    title: 'Quarterly Town Hall & Product Roadmap Q3',
    category: 'Event',
    priority: 'Medium',
    content: 'Our next town hall is scheduled for Friday, June 26 at 4:30 PM IST / 7:00 AM EST. Join us as James Wilson shares organizational changes and engineering achievements.',
    publishedDate: '2026-06-22',
    expiryDate: '2026-06-27',
    scope: 'Global',
    viewsCount: 30,
    likesCount: 12,
    acknowledgments: [],
    requiresAcknowledgment: false
  },
  {
    id: 'ann-3',
    title: 'Biometric System Maintenance - APAC offices',
    category: 'System',
    priority: 'High',
    content: 'Biometric terminals in Noida and Bangalore will be offline on June 27 from 6 PM to 10 PM IST. Please check in via Geo / GPS method in the app if working overtime.',
    publishedDate: '2026-06-23',
    expiryDate: '2026-06-28',
    scope: 'Location',
    targetDetail: 'India',
    viewsCount: 15,
    likesCount: 2,
    acknowledgments: ['emp-1'],
    requiresAcknowledgment: true
  }
];
