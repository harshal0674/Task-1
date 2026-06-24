'use client';

import React from 'react';
import Link from 'next/link';
import { useRole } from '../../context/RoleContext';
import { mockEmployees } from '../../lib/mock-data/employees';
import { mockLeaveRequests } from '../../lib/mock-data/leave';
import { mockTrainingModules } from '../../lib/mock-data/training';
import { mockJobPostings } from '../../lib/mock-data/recruitment';
import { mockAnnouncements } from '../../lib/mock-data/announcements';
import { 
  Sparkles, 
  Calendar, 
  TrendingUp, 
  Award, 
  Users, 
  Clock, 
  CheckSquare, 
  Briefcase, 
  ShieldAlert, 
  ChevronRight, 
  Volume2, 
  BookOpen 
} from 'lucide-react';

export default function DashboardHome() {
  const { role } = useRole();

  // Pick employee representing the role for the greeting card
  const getMockedEmployee = () => {
    switch (role) {
      case 'employee': return mockEmployees.find(e => e.id === 'emp-1'); // Priya (employee)
      case 'manager': return mockEmployees.find(e => e.id === 'emp-2'); // Arjun (manager)
      case 'hr': return mockEmployees.find(e => e.id === 'emp-3'); // Sneha (hr)
      case 'admin': return mockEmployees.find(e => e.id === 'emp-8'); // James (admin)
    }
  };

  const currentEmp = getMockedEmployee() || mockEmployees[0];
  const pendingLeaves = mockLeaveRequests.filter(r => r.status === 'Pending').length;
  const unfinishedTrainings = mockTrainingModules.filter(m => m.status !== 'Completed').length;
  const activeJobs = mockJobPostings.filter(j => j.status === 'Open').length;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Welcome Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary/95 to-secondary p-5 text-white shadow-lg">
        <div className="relative z-10">
          <div className="flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded-full text-[9px] w-fit font-bold uppercase border border-white/20">
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>Sandbox: {role} Mode</span>
          </div>
          <h2 className="text-lg font-black tracking-tight mt-2.5">Hello, {currentEmp.name}!</h2>
          <p className="text-[10px] opacity-90 mt-0.5 leading-none">
            {currentEmp.designation} • {currentEmp.department}
          </p>
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[10px]">
            <span className="opacity-80">Region: {currentEmp.country}</span>
            <span className="font-semibold bg-white text-primary px-2 py-0.5 rounded-md">
              {currentEmp.currency} Payroll
            </span>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 top-0 opacity-10 flex items-center pointer-events-none pr-4">
          <Award className="w-32 h-32 rotate-12" />
        </div>
      </div>

      {/* Announcements Scroller */}
      {mockAnnouncements.length > 0 && (
        <Link 
          href="/announcements" 
          className="flex items-center gap-2.5 bg-muted/60 border border-border/80 hover:bg-muted p-2.5 rounded-xl transition-all duration-200"
        >
          <div className="p-1.5 rounded-lg bg-accent/15 text-accent animate-bounce">
            <Volume2 className="w-3.5 h-3.5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] font-bold text-foreground truncate">
              {mockAnnouncements[0].title}
            </div>
            <div className="text-[8px] text-muted-foreground truncate">
              {mockAnnouncements[0].content}
            </div>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
        </Link>
      )}

      {/* Role-Specific Dashboard Metrics */}
      <div className="space-y-3.5">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Quick Insights</h3>
        
        {role === 'employee' && (
          <div className="grid grid-cols-2 gap-3">
            <Link href="/attendance" className="bg-background border border-border p-3.5 rounded-2xl hover:border-primary/50 transition-colors shadow-soft">
              <Clock className="w-5 h-5 text-primary mb-2" />
              <div className="text-xs font-bold text-foreground">Clock In/Out</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">Shift: 9 AM - 6 PM</div>
            </Link>
            <Link href="/training" className="bg-background border border-border p-3.5 rounded-2xl hover:border-secondary/50 transition-colors shadow-soft">
              <BookOpen className="w-5 h-5 text-secondary mb-2" />
              <div className="text-xs font-bold text-foreground">Training Tasks</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">{unfinishedTrainings} courses pending</div>
            </Link>
            <Link href="/performance" className="bg-background border border-border p-3.5 rounded-2xl hover:border-accent/50 transition-colors shadow-soft">
              <TrendingUp className="w-5 h-5 text-accent mb-2" />
              <div className="text-xs font-bold text-foreground">My OKRs</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">Q2 Goal: Revamp Nextjs</div>
            </Link>
            <Link href="/contributions" className="bg-background border border-border p-3.5 rounded-2xl hover:border-success/50 transition-colors shadow-soft">
              <Award className="w-5 h-5 text-success mb-2" />
              <div className="text-xs font-bold text-foreground">Contributions</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">Log custom works</div>
            </Link>
          </div>
        )}

        {role === 'manager' && (
          <div className="grid grid-cols-2 gap-3">
            <Link href="/leave" className="bg-background border border-border p-3.5 rounded-2xl hover:border-secondary/50 transition-colors shadow-soft relative">
              <Calendar className="w-5 h-5 text-secondary mb-2" />
              {pendingLeaves > 0 && (
                <span className="absolute top-3.5 right-3.5 w-5 h-5 bg-destructive text-white rounded-full flex items-center justify-center text-[9px] font-bold">
                  {pendingLeaves}
                </span>
              )}
              <div className="text-xs font-bold text-foreground">Leave Queue</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">Approve team leaves</div>
            </Link>
            <Link href="/team" className="bg-background border border-border p-3.5 rounded-2xl hover:border-primary/50 transition-colors shadow-soft">
              <Users className="w-5 h-5 text-primary mb-2" />
              <div className="text-xs font-bold text-foreground">My Roster</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">Manage reporting tree</div>
            </Link>
            <Link href="/performance" className="bg-background border border-border p-3.5 rounded-2xl hover:border-accent/50 transition-colors shadow-soft">
              <TrendingUp className="w-5 h-5 text-accent mb-2" />
              <div className="text-xs font-bold text-foreground">Team Reviews</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">Rate quarterly goals</div>
            </Link>
            <Link href="/training" className="bg-background border border-border p-3.5 rounded-2xl hover:border-success/50 transition-colors shadow-soft">
              <BookOpen className="w-5 h-5 text-success mb-2" />
              <div className="text-xs font-bold text-foreground">Assigned Learn</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">Verify team compliance</div>
            </Link>
          </div>
        )}

        {role === 'hr' && (
          <div className="grid grid-cols-2 gap-3">
            <Link href="/recruitment" className="bg-background border border-border p-3.5 rounded-2xl hover:border-primary/50 transition-colors shadow-soft">
              <Briefcase className="w-5 h-5 text-primary mb-2" />
              <div className="text-xs font-bold text-foreground">Hiring Board</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">{activeJobs} open roles</div>
            </Link>
            <Link href="/analytics" className="bg-background border border-border p-3.5 rounded-2xl hover:border-accent/50 transition-colors shadow-soft">
              <TrendingUp className="w-5 h-5 text-accent mb-2" />
              <div className="text-xs font-bold text-foreground">Org Metrics</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">Leave utilization & headcount</div>
            </Link>
            <Link href="/announcements" className="bg-background border border-border p-3.5 rounded-2xl hover:border-secondary/50 transition-colors shadow-soft">
              <Volume2 className="w-5 h-5 text-secondary mb-2" />
              <div className="text-xs font-bold text-foreground">Broadcasts</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">Push company rules</div>
            </Link>
            <Link href="/training" className="bg-background border border-border p-3.5 rounded-2xl hover:border-success/50 transition-colors shadow-soft">
              <BookOpen className="w-5 h-5 text-success mb-2" />
              <div className="text-xs font-bold text-foreground">L&D Audits</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">Inclusion course stats</div>
            </Link>
          </div>
        )}

        {role === 'admin' && (
          <div className="grid grid-cols-2 gap-3">
            <Link href="/analytics" className="bg-background border border-border p-3.5 rounded-2xl hover:border-accent/50 transition-colors shadow-soft">
              <TrendingUp className="w-5 h-5 text-accent mb-2" />
              <div className="text-xs font-bold text-foreground">Org Dashboard</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">Headcount & expense details</div>
            </Link>
            <Link href="/team" className="bg-background border border-border p-3.5 rounded-2xl hover:border-primary/50 transition-colors shadow-soft">
              <Users className="w-5 h-5 text-primary mb-2" />
              <div className="text-xs font-bold text-foreground">Global Directory</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">8 active members</div>
            </Link>
            <Link href="/announcements" className="bg-background border border-border p-3.5 rounded-2xl hover:border-secondary/50 transition-colors shadow-soft">
              <Volume2 className="w-5 h-5 text-secondary mb-2" />
              <div className="text-xs font-bold text-foreground">Global Alerts</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">Emergency alerts & scopes</div>
            </Link>
            <Link href="/training" className="bg-background border border-border p-3.5 rounded-2xl hover:border-success/50 transition-colors shadow-soft">
              <BookOpen className="w-5 h-5 text-success mb-2" />
              <div className="text-xs font-bold text-foreground">Academy Core</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">4 courses published</div>
            </Link>
          </div>
        )}
      </div>

      {/* Secondary Fast Action Buttons */}
      <div className="border-t border-border pt-4">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">Other Services</h3>
        <div className="flex gap-2 justify-between">
          <Link href="/onboarding" className="flex-1 flex flex-col items-center justify-center p-3 bg-muted/40 rounded-xl hover:bg-muted text-center border border-border/80">
            <CheckSquare className="w-4 h-4 text-secondary mb-1" />
            <span className="text-[10px] font-semibold text-foreground">Onboarding</span>
          </Link>
          <Link href="/payroll" className="flex-1 flex flex-col items-center justify-center p-3 bg-muted/40 rounded-xl hover:bg-muted text-center border border-border/80">
            <Clock className="w-4 h-4 text-primary mb-1" />
            <span className="text-[10px] font-semibold text-foreground">Payroll</span>
          </Link>
          <Link href="/documents" className="flex-1 flex flex-col items-center justify-center p-3 bg-muted/40 rounded-xl hover:bg-muted text-center border border-border/80">
            <ShieldAlert className="w-4 h-4 text-accent mb-1" />
            <span className="text-[10px] font-semibold text-foreground">Documents</span>
          </Link>
          <Link href="/expenses" className="flex-1 flex flex-col items-center justify-center p-3 bg-muted/40 rounded-xl hover:bg-muted text-center border border-border/80">
            <Award className="w-4 h-4 text-success mb-1" />
            <span className="text-[10px] font-semibold text-foreground">Expenses</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
