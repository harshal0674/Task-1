export interface LeaveType {
  code: string;
  name: string;
  totalDays: number;
  color: string;
}

export interface LeaveBalance {
  leaveTypeCode: string;
  leaveTypeName: string;
  total: number;
  used: number;
  remaining: number;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveTypeCode: string;
  leaveTypeName: string;
  startDate: string;
  endDate: string;
  halfDay: boolean;
  totalDays: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  appliedDate: string;
  managerComment?: string;
}

export const mockLeaveTypes: LeaveType[] = [
  { code: 'AL', name: 'Annual Leave', totalDays: 18, color: 'bg-primary' },
  { code: 'SL', name: 'Sick Leave', totalDays: 10, color: 'bg-destructive' },
  { code: 'PL', name: 'Parental Leave', totalDays: 12, color: 'bg-secondary' },
  { code: 'CL', name: 'Casual Leave', totalDays: 6, color: 'bg-accent' },
];

export const mockLeaveBalances: Record<string, LeaveBalance[]> = {
  'emp-1': [
    { leaveTypeCode: 'AL', leaveTypeName: 'Annual Leave', total: 18, used: 4, remaining: 14 },
    { leaveTypeCode: 'SL', leaveTypeName: 'Sick Leave', total: 10, used: 2, remaining: 8 },
    { leaveTypeCode: 'PL', leaveTypeName: 'Parental Leave', total: 12, used: 0, remaining: 12 },
    { leaveTypeCode: 'CL', leaveTypeName: 'Casual Leave', total: 6, used: 1, remaining: 5 }
  ],
  'emp-2': [
    { leaveTypeCode: 'AL', leaveTypeName: 'Annual Leave', total: 18, used: 6, remaining: 12 },
    { leaveTypeCode: 'SL', leaveTypeName: 'Sick Leave', total: 10, used: 3, remaining: 7 },
    { leaveTypeCode: 'PL', leaveTypeName: 'Parental Leave', total: 12, used: 0, remaining: 12 },
    { leaveTypeCode: 'CL', leaveTypeName: 'Casual Leave', total: 6, used: 2, remaining: 4 }
  ]
};

export const mockLeaveRequests: LeaveRequest[] = [
  {
    id: 'lr-1',
    employeeId: 'emp-1',
    employeeName: 'Priya Sharma',
    leaveTypeCode: 'AL',
    leaveTypeName: 'Annual Leave',
    startDate: '2026-07-10',
    endDate: '2026-07-12',
    halfDay: false,
    totalDays: 3,
    reason: 'Family trip to Shimla',
    status: 'Pending',
    appliedDate: '2026-06-21'
  },
  {
    id: 'lr-2',
    employeeId: 'emp-1',
    employeeName: 'Priya Sharma',
    leaveTypeCode: 'SL',
    leaveTypeName: 'Sick Leave',
    startDate: '2026-05-12',
    endDate: '2026-05-12',
    halfDay: false,
    totalDays: 1,
    reason: 'Fever and cold',
    status: 'Approved',
    appliedDate: '2026-05-12',
    managerComment: 'Take care!'
  },
  {
    id: 'lr-3',
    employeeId: 'emp-3',
    employeeName: 'Sneha Patel',
    leaveTypeCode: 'AL',
    leaveTypeName: 'Annual Leave',
    startDate: '2026-06-25',
    endDate: '2026-06-28',
    halfDay: false,
    totalDays: 4,
    reason: 'Attending cousin\'s wedding',
    status: 'Pending',
    appliedDate: '2026-06-20'
  },
  {
    id: 'lr-4',
    employeeId: 'emp-5',
    employeeName: 'Sarah Johnson',
    leaveTypeCode: 'AL',
    leaveTypeName: 'Annual Leave',
    startDate: '2026-06-15',
    endDate: '2026-06-18',
    halfDay: false,
    totalDays: 4,
    reason: 'Summer vacation',
    status: 'Approved',
    appliedDate: '2026-06-01',
    managerComment: 'Approved, ensure handover is complete.'
  },
  {
    id: 'lr-5',
    employeeId: 'emp-4',
    employeeName: 'Rahul Verma',
    leaveTypeCode: 'CL',
    leaveTypeName: 'Casual Leave',
    startDate: '2026-06-29',
    endDate: '2026-06-29',
    halfDay: true,
    totalDays: 0.5,
    reason: 'Bank visit',
    status: 'Pending',
    appliedDate: '2026-06-22'
  }
];
