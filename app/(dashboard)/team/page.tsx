'use client';

import React, { useState } from 'react';
import { useRole } from '../../../context/RoleContext';
import { mockEmployees, Employee } from '../../../lib/mock-data/employees';
import { ShieldAlert, Users, Search, ChevronRight, GitFork, UserCheck } from 'lucide-react';

export default function TeamPage() {
  const { role } = useRole();
  const [searchTerm, setSearchTerm] = useState('');

  const isSupervisor = ['manager', 'hr', 'admin'].includes(role);

  if (!isSupervisor) {
    return (
      <div className="min-h-[400px] flex flex-col items-center justify-center text-center space-y-4 animate-fade-in">
        <div className="p-4 rounded-full bg-destructive/10 text-destructive border border-destructive/20 shadow-soft">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">Access Restricted</h3>
          <p className="text-xs text-muted-foreground max-w-[280px] mt-1.5 leading-relaxed">
            Team Management and Reporting Tree audits are only visible to managers, HR leads, and administrators.
          </p>
        </div>
        <div className="text-[10px] bg-muted px-2.5 py-1 rounded-full border text-muted-foreground font-semibold">
          Current Role: {role}
        </div>
      </div>
    );
  }

  // Filter roster
  const filteredRoster = mockEmployees.filter((emp) => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.designation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getManagerName = (managerId?: string) => {
    if (!managerId) return 'None (Global Head)';
    const m = mockEmployees.find(e => e.id === managerId);
    return m ? m.name : 'Unknown';
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between border-b border-border pb-1.5">
        <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Team Directory</h2>
        <span className="text-[10px] text-muted-foreground font-semibold">Org Roster</span>
      </div>

      {/* Roster Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/60" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search name, department, designation..."
          className="w-full pl-10 pr-4 py-2 border border-border rounded-xl bg-background text-xs placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all shadow-soft"
        />
      </div>

      {/* Roster list */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5 flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-primary" />
          Roster Directory ({filteredRoster.length} members)
        </h3>

        <div className="divide-y divide-border">
          {filteredRoster.map((emp) => (
            <div key={emp.id} className="py-2.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <img
                  src={emp.avatarUrl}
                  alt={emp.name}
                  className="w-8 h-8 rounded-full object-cover border border-border shadow-sm"
                />
                <div>
                  <div className="font-bold text-foreground">{emp.name}</div>
                  <div className="text-[9px] text-muted-foreground leading-none mt-0.5">
                    {emp.designation} • {emp.department}
                  </div>
                  <div className="text-[8px] text-muted-foreground/80 mt-1">
                    Manager: {getManagerName(emp.managerId)}
                  </div>
                </div>
              </div>

              <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold ${
                emp.status === 'Active' 
                  ? 'bg-success/15 text-success border border-success/20' 
                  : emp.status === 'Onboarding'
                    ? 'bg-warning/15 text-warning border border-warning/20'
                    : 'bg-destructive/15 text-destructive border border-destructive/20'
              }`}>
                {emp.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Reporting hierarchy tree */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5 flex items-center gap-1.5">
          <GitFork className="w-3.5 h-3.5 text-secondary" />
          Org Hierarchy
        </h3>

        <div className="space-y-3 pl-1 border-l border-dashed border-border/80">
          {/* Level 0: Global Chief (James Wilson) */}
          <div className="relative pl-3">
            <div className="absolute left-0 top-3.5 w-2 h-0.5 bg-border/80" />
            <div className="bg-gradient-to-r from-primary/10 to-transparent border border-primary/20 p-2.5 rounded-xl flex items-center gap-2">
              <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150" alt="James" className="w-7 h-7 rounded-full object-cover border border-border shadow-sm" />
              <div>
                <div className="text-xs font-bold text-foreground">James Wilson</div>
                <div className="text-[8px] text-muted-foreground">Chief Operating Officer & Admin (L0)</div>
              </div>
            </div>

            {/* Level 1: Reporting managers (Arjun Mehta, Emily Carter) */}
            <div className="mt-3 ml-4 pl-1 border-l border-dashed border-border/80 space-y-3">
              {/* Manager 1: Arjun Mehta */}
              <div className="relative pl-3">
                <div className="absolute left-0 top-3.5 w-2 h-0.5 bg-border/80" />
                <div className="bg-secondary/5 border border-secondary/10 p-2.5 rounded-xl flex items-center gap-2">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" alt="Arjun" className="w-7 h-7 rounded-full object-cover border border-border shadow-sm" />
                  <div>
                    <div className="text-xs font-bold text-foreground">Arjun Mehta</div>
                    <div className="text-[8px] text-muted-foreground">Engineering Manager (L1)</div>
                  </div>
                </div>

                {/* Level 2: Arjun's reportees (Priya, Sarah, Sneha) */}
                <div className="mt-3 ml-4 pl-1 border-l border-dashed border-border/80 space-y-2">
                  <div className="relative pl-3">
                    <div className="absolute left-0 top-3 w-2 h-0.5 bg-border/80" />
                    <div className="text-[10px] font-semibold text-foreground bg-muted/30 p-2 rounded-lg border border-border/80 flex items-center gap-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-success" />
                      <span>Priya Sharma (Senior Frontend Dev)</span>
                    </div>
                  </div>
                  <div className="relative pl-3">
                    <div className="absolute left-0 top-3 w-2 h-0.5 bg-border/80" />
                    <div className="text-[10px] font-semibold text-foreground bg-muted/30 p-2 rounded-lg border border-border/80 flex items-center gap-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-success" />
                      <span>Sarah Johnson (Cloud Engineer)</span>
                    </div>
                  </div>
                  <div className="relative pl-3">
                    <div className="absolute left-0 top-3 w-2 h-0.5 bg-border/80" />
                    <div className="text-[10px] font-semibold text-foreground bg-muted/30 p-2 rounded-lg border border-border/80 flex items-center gap-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-success" />
                      <span>Sneha Patel (HR Lead - APAC)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Manager 2: Emily Carter */}
              <div className="relative pl-3">
                <div className="absolute left-0 top-3.5 w-2 h-0.5 bg-border/80" />
                <div className="bg-secondary/5 border border-secondary/10 p-2.5 rounded-xl flex items-center gap-2">
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150" alt="Emily" className="w-7 h-7 rounded-full object-cover border border-border shadow-sm" />
                  <div>
                    <div className="text-xs font-bold text-foreground">Emily Carter</div>
                    <div className="text-[8px] text-muted-foreground">HR Director - Global (L1)</div>
                  </div>
                </div>

                {/* Level 2: Emily's reportees */}
                <div className="mt-3 ml-4 pl-1 border-l border-dashed border-border/80 space-y-2">
                  <div className="relative pl-3">
                    <div className="absolute left-0 top-3 w-2 h-0.5 bg-border/80" />
                    <div className="text-[10px] font-semibold text-foreground bg-muted/30 p-2 rounded-lg border border-border/80 flex items-center gap-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-success" />
                      <span>Rahul Verma (Product Designer - Onboarding)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
