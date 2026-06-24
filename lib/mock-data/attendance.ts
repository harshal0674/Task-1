export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  clockInTime?: string;
  clockOutTime?: string;
  status: 'Present' | 'Absent' | 'Late' | 'Half-day';
  locationVerified: boolean;
  ipValidated: boolean;
  verificationMethod?: 'Selfie' | 'Geo' | 'IP' | 'Biometric' | 'Manual';
  productiveHours: number;
  breakHours: number;
  overtimeHours: number;
}

export interface ShiftInfo {
  day: string;
  shiftName: string;
  hours: string;
  type: 'Regular' | 'Weekend' | 'Holiday';
}

export const mockShifts: ShiftInfo[] = [
  { day: 'Monday', shiftName: 'General Shift', hours: '09:00 AM - 06:00 PM', type: 'Regular' },
  { day: 'Tuesday', shiftName: 'General Shift', hours: '09:00 AM - 06:00 PM', type: 'Regular' },
  { day: 'Wednesday', shiftName: 'General Shift', hours: '09:00 AM - 06:00 PM', type: 'Regular' },
  { day: 'Thursday', shiftName: 'General Shift', hours: '09:00 AM - 06:00 PM', type: 'Regular' },
  { day: 'Friday', shiftName: 'General Shift', hours: '09:00 AM - 06:00 PM', type: 'Regular' },
  { day: 'Saturday', shiftName: 'Weekend Off', hours: '-', type: 'Weekend' },
  { day: 'Sunday', shiftName: 'Weekend Off', hours: '-', type: 'Weekend' },
];

export const mockAttendanceRecords: AttendanceRecord[] = [
  // Current user (Priya Sharma - emp-1) records for past week
  {
    id: 'att-1',
    employeeId: 'emp-1',
    employeeName: 'Priya Sharma',
    date: '2026-06-22',
    clockInTime: '08:55 AM',
    clockOutTime: '06:05 PM',
    status: 'Present',
    locationVerified: true,
    ipValidated: true,
    verificationMethod: 'Biometric',
    productiveHours: 8.2,
    breakHours: 0.8,
    overtimeHours: 0.2
  },
  {
    id: 'att-2',
    employeeId: 'emp-1',
    employeeName: 'Priya Sharma',
    date: '2026-06-23',
    clockInTime: '09:12 AM',
    clockOutTime: '06:00 PM',
    status: 'Present',
    locationVerified: true,
    ipValidated: true,
    verificationMethod: 'Geo',
    productiveHours: 7.9,
    breakHours: 0.9,
    overtimeHours: 0
  },
  // Other employees with exceptions
  {
    id: 'att-3',
    employeeId: 'emp-2',
    employeeName: 'Arjun Mehta',
    date: '2026-06-23',
    clockInTime: '09:45 AM',
    clockOutTime: '06:15 PM',
    status: 'Late',
    locationVerified: true,
    ipValidated: true,
    verificationMethod: 'IP',
    productiveHours: 7.5,
    breakHours: 1.0,
    overtimeHours: 0
  },
  {
    id: 'att-4',
    employeeId: 'emp-3',
    employeeName: 'Sneha Patel',
    date: '2026-06-23',
    clockInTime: '08:50 AM',
    clockOutTime: '06:30 PM',
    status: 'Present',
    locationVerified: true,
    ipValidated: true,
    verificationMethod: 'Selfie',
    productiveHours: 8.6,
    breakHours: 1.0,
    overtimeHours: 0.6
  },
  {
    id: 'att-5',
    employeeId: 'emp-5',
    employeeName: 'Sarah Johnson',
    date: '2026-06-23',
    clockInTime: '09:05 AM',
    clockOutTime: '05:00 PM',
    status: 'Present',
    locationVerified: true,
    ipValidated: true,
    verificationMethod: 'IP',
    productiveHours: 7.2,
    breakHours: 0.7,
    overtimeHours: 0
  },
  {
    id: 'att-6',
    employeeId: 'emp-6',
    employeeName: 'Michael Davis',
    date: '2026-06-23',
    clockInTime: '10:02 AM',
    clockOutTime: '02:00 PM',
    status: 'Half-day',
    locationVerified: false,
    ipValidated: true,
    verificationMethod: 'Manual',
    productiveHours: 3.5,
    breakHours: 0.5,
    overtimeHours: 0
  },
  {
    id: 'att-7',
    employeeId: 'emp-7',
    employeeName: 'Emily Carter',
    date: '2026-06-23',
    clockInTime: undefined,
    clockOutTime: undefined,
    status: 'Absent',
    locationVerified: false,
    ipValidated: false,
    productiveHours: 0,
    breakHours: 0,
    overtimeHours: 0
  }
];
