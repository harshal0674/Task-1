'use client';

import React, { useState, useEffect } from 'react';
import { useRole } from '../../../context/RoleContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend
} from 'recharts';
import { TrendingUp, BarChart3, PieChart as PieIcon, ShieldAlert } from 'lucide-react';

export default function AnalyticsPage() {
  const { role } = useRole();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="text-center py-8 text-xs text-muted-foreground">Loading interactive data...</div>;
  }

  // --- DATA DEFINITIONS ---
  const COLORS = ['var(--color-primary)', 'var(--color-secondary)', 'var(--color-accent)', 'var(--color-destructive)'];

  // 1. Personal Employee Data
  const personalWeeklyHours = [
    { day: 'Mon', hours: 8.5 },
    { day: 'Tue', hours: 7.9 },
    { day: 'Wed', hours: 8.2 },
    { day: 'Thu', hours: 9.0 },
    { day: 'Fri', hours: 8.0 }
  ];

  const personalLeaveUsage = [
    { name: 'Annual', value: 4 },
    { name: 'Sick', value: 2 },
    { name: 'Parental', value: 0 },
    { name: 'Casual', value: 1 }
  ];

  // 2. Manager Team Data
  const teamAttendanceRates = [
    { name: 'Priya', rate: 98 },
    { name: 'Arjun', rate: 92 },
    { name: 'Sneha', rate: 96 },
    { name: 'Sarah', rate: 99 },
    { name: 'Rahul', rate: 80 }
  ];

  const teamLeaveUtilization = [
    { name: 'Priya', days: 7 },
    { name: 'Arjun', days: 11 },
    { name: 'Sneha', days: 4 },
    { name: 'Sarah', days: 8 },
    { name: 'Rahul', days: 1 }
  ];

  // 3. HR/Admin Org-wide Data
  const orgHeadcountDept = [
    { name: 'Engineering', value: 4 },
    { name: 'HR/People Ops', value: 2 },
    { name: 'Product Design', value: 1 },
    { name: 'Operations', value: 1 }
  ];

  const orgExpensesCategory = [
    { name: 'Travel', amount: 85000 },
    { name: 'Meals', amount: 32000 },
    { name: 'Software', amount: 145000 },
    { name: 'Supplies', amount: 28000 }
  ];

  const orgMonthlyAttendanceTrend = [
    { month: 'Jan', rate: 96.5 },
    { month: 'Feb', rate: 97.2 },
    { month: 'Mar', rate: 95.8 },
    { month: 'Apr', rate: 96.0 },
    { month: 'May', rate: 97.8 },
    { month: 'Jun', rate: 98.2 }
  ];

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between border-b border-border pb-1.5">
        <h2 className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
          <BarChart3 className="w-4 h-4 text-primary" />
          Analytics Dashboard
        </h2>
        <span className="text-[9px] bg-muted border border-border px-2 py-0.5 rounded-full font-bold uppercase text-muted-foreground">
          Scope: {role === 'employee' ? 'Self' : role === 'manager' ? 'Team' : 'Org-wide'}
        </span>
      </div>

      {/* --- EMPLOYEE ANALYTICS --- */}
      {role === 'employee' && (
        <div className="space-y-4 text-xs font-semibold">
          {/* Weekly attendance Hours */}
          <div className="bg-background border border-border rounded-2xl p-4 shadow-soft">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground mb-3">
              Weekly Work Hours (Bar Chart)
            </h3>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={personalWeeklyHours} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                  <XAxis dataKey="day" tick={{ fontSize: 9 }} stroke="var(--color-muted-foreground)" />
                  <YAxis tick={{ fontSize: 9 }} stroke="var(--color-muted-foreground)" />
                  <Tooltip contentStyle={{ fontSize: 10, background: 'var(--background)', borderColor: 'var(--color-border)' }} />
                  <Bar dataKey="hours" fill="rgb(var(--color-primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Leave usage donut */}
          <div className="bg-background border border-border rounded-2xl p-4 shadow-soft">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground mb-3">
              Leave Entitlement Usage (Donut Chart)
            </h3>
            <div className="h-44 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={personalLeaveUsage.filter(d => d.value > 0)}
                    cx="50%"
                    cy="50%"
                    innerRadius={35}
                    outerRadius={55}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {personalLeaveUsage.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: 10, background: 'var(--background)', borderColor: 'var(--color-border)' }} />
                  <Legend wrapperStyle={{ fontSize: 8 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* --- MANAGER ANALYTICS --- */}
      {role === 'manager' && (
        <div className="space-y-4 text-xs font-semibold">
          {/* Headcount snapshot */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-background border border-border rounded-xl p-3 shadow-soft text-center">
              <div className="text-[9px] text-muted-foreground uppercase font-bold">Team headcount</div>
              <div className="text-xl font-black text-foreground mt-1">5 members</div>
            </div>
            <div className="bg-background border border-border rounded-xl p-3 shadow-soft text-center">
              <div className="text-[9px] text-muted-foreground uppercase font-bold">Avg compliance rate</div>
              <div className="text-xl font-black text-secondary mt-1">94%</div>
            </div>
          </div>

          {/* Attendance rates per member */}
          <div className="bg-background border border-border rounded-2xl p-4 shadow-soft">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground mb-3">
              Attendance rates per member (%)
            </h3>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={teamAttendanceRates} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke="var(--color-muted-foreground)" />
                  <YAxis domain={[70, 100]} tick={{ fontSize: 9 }} stroke="var(--color-muted-foreground)" />
                  <Tooltip contentStyle={{ fontSize: 10, background: 'var(--background)', borderColor: 'var(--color-border)' }} />
                  <Bar dataKey="rate" fill="rgb(var(--color-secondary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Team leave utilization */}
          <div className="bg-background border border-border rounded-2xl p-4 shadow-soft">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground mb-3">
              Leave utilization (days used)
            </h3>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={teamLeaveUtilization} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke="var(--color-muted-foreground)" />
                  <YAxis tick={{ fontSize: 9 }} stroke="var(--color-muted-foreground)" />
                  <Tooltip contentStyle={{ fontSize: 10, background: 'var(--background)', borderColor: 'var(--color-border)' }} />
                  <Bar dataKey="days" fill="rgb(var(--color-accent))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* --- HR/ADMIN ANALYTICS --- */}
      {['hr', 'admin'].includes(role) && (
        <div className="space-y-4 text-xs font-semibold">
          {/* Org wide metrics */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-background border border-border rounded-xl p-3 shadow-soft text-center">
              <div className="text-[9px] text-muted-foreground uppercase font-bold">Total org headcount</div>
              <div className="text-xl font-black text-foreground mt-1">8 employees</div>
            </div>
            <div className="bg-background border border-border rounded-xl p-3 shadow-soft text-center">
              <div className="text-[9px] text-muted-foreground uppercase font-bold">Open Positions</div>
              <div className="text-xl font-black text-primary mt-1">3 postings</div>
            </div>
          </div>

          {/* Org-wide headcount distribution */}
          <div className="bg-background border border-border rounded-2xl p-4 shadow-soft">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground mb-3">
              Headcount by Department
            </h3>
            <div className="h-44 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={orgHeadcountDept}
                    cx="50%"
                    cy="50%"
                    outerRadius={50}
                    dataKey="value"
                    labelLine={false}
                  >
                    {orgHeadcountDept.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: 10, background: 'var(--background)', borderColor: 'var(--color-border)' }} />
                  <Legend wrapperStyle={{ fontSize: 8 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Org expenses totals */}
          <div className="bg-background border border-border rounded-2xl p-4 shadow-soft">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground mb-3">
              Org-wide Expense totals (INR)
            </h3>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={orgExpensesCategory} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 8 }} stroke="var(--color-muted-foreground)" />
                  <YAxis tick={{ fontSize: 8 }} stroke="var(--color-muted-foreground)" />
                  <Tooltip contentStyle={{ fontSize: 10, background: 'var(--background)', borderColor: 'var(--color-border)' }} />
                  <Bar dataKey="amount" fill="rgb(var(--color-primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Avg attendance rate trends */}
          <div className="bg-background border border-border rounded-2xl p-4 shadow-soft">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground mb-3">
              Avg Attendance rate trend (%)
            </h3>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={orgMonthlyAttendanceTrend} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                  <XAxis dataKey="month" tick={{ fontSize: 9 }} stroke="var(--color-muted-foreground)" />
                  <YAxis domain={[90, 100]} tick={{ fontSize: 9 }} stroke="var(--color-muted-foreground)" />
                  <Tooltip contentStyle={{ fontSize: 10, background: 'var(--background)', borderColor: 'var(--color-border)' }} />
                  <Line type="monotone" dataKey="rate" stroke="rgb(var(--color-secondary))" strokeWidth={2.5} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
