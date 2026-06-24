'use client';

import React, { useState } from 'react';
import { useRole } from '../../../context/RoleContext';
import { mockContributions, mockProjects, Contribution } from '../../../lib/mock-data/contributions';
import { Award, Plus, Sparkles, FolderOpen, Calendar, Clock, RefreshCw } from 'lucide-react';

export default function ContributionsPage() {
  const { role } = useRole();
  const [logs, setLogs] = useState<Contribution[]>(mockContributions);
  
  // Form states
  const [selectedProject, setSelectedProject] = useState(mockProjects[0]);
  const [description, setDescription] = useState('');
  const [hours, setHours] = useState('');
  const [date, setDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleLogContribution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !hours || !date) return;

    setIsSubmitting(true);
    triggerToast("Logging contribution entry...");

    setTimeout(() => {
      setIsSubmitting(false);
      triggerToast("Contribution logged successfully!");

      const newContribution: Contribution = {
        id: `con-${Date.now()}`,
        employeeId: 'emp-1',
        employeeName: 'Priya Sharma',
        project: selectedProject,
        description,
        hours: parseFloat(hours) || 0,
        date
      };

      setLogs(prev => [newContribution, ...prev]);

      // Reset Form
      setDescription('');
      setHours('');
      setDate('');
    }, 1200);
  };

  const isSupervisor = ['manager', 'hr', 'admin'].includes(role);

  // Stats calculation
  const personalLogs = logs.filter(l => l.employeeId === 'emp-1');
  const totalHours = personalLogs.reduce((acc, curr) => acc + curr.hours, 0);

  // Group by project to find top projects
  const projectHrs: Record<string, number> = {};
  personalLogs.forEach(l => {
    projectHrs[l.project] = (projectHrs[l.project] || 0) + l.hours;
  });
  const topProject = Object.keys(projectHrs).reduce((a, b) => projectHrs[a] > projectHrs[b] ? a : b, 'None');

  return (
    <div className="space-y-4 animate-fade-in relative">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 w-[340px] bg-foreground text-background text-xs py-2 px-3 rounded-xl shadow-xl z-50 flex items-center gap-2 border border-border animate-slide-in">
          <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          <span className="flex-1 font-semibold">{toastMessage}</span>
        </div>
      )}

      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Contributions</h2>
        <span className="text-[10px] text-muted-foreground font-semibold">Activity Logger</span>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="bg-background border border-border rounded-xl p-3 shadow-soft flex flex-col justify-between">
          <span className="text-[9px] text-muted-foreground font-bold uppercase tracking-wider">Total logged time</span>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-base font-black text-foreground">{totalHours}</span>
            <span className="text-[9px] text-muted-foreground">hrs</span>
          </div>
          <span className="text-[8px] text-muted-foreground leading-none mt-1">Across all repositories</span>
        </div>
        <div className="bg-background border border-border rounded-xl p-3 shadow-soft flex flex-col justify-between">
          <span className="text-[9px] text-muted-foreground font-bold uppercase tracking-wider">Top Project</span>
          <div className="text-xs font-black text-primary mt-2 truncate max-w-[150px] leading-tight">
            {topProject}
          </div>
          <span className="text-[8px] text-muted-foreground leading-none mt-1">Highest hours allocation</span>
        </div>
      </div>

      {/* Log Contribution Form */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5 flex items-center gap-1.5">
          <Plus className="w-3.5 h-3.5 text-primary" />
          Record New Activity
        </h3>

        <form onSubmit={handleLogContribution} className="space-y-3 text-xs">
          <div className="space-y-1">
            <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Project Name</label>
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="w-full p-2 border border-border rounded-xl bg-muted/40 font-semibold focus:outline-none"
            >
              {mockProjects.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Hours Spent</label>
              <input
                type="number"
                step="0.5"
                required
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                placeholder="e.g. 4.5"
                className="w-full p-2 border border-border rounded-xl bg-muted/40 font-semibold focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Activity Date</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full p-2 border border-border rounded-xl bg-muted/40 font-semibold focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Description of Work</label>
            <textarea
              required
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detail the sprint tasks accomplished..."
              className="w-full p-2 border border-border rounded-xl bg-muted/40 font-semibold focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2 bg-primary hover:bg-primary/95 text-primary-foreground font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                Logging work...
              </>
            ) : (
              'Save Contribution'
            )}
          </button>
        </form>
      </div>

      {/* Team Contributions Logs View (Only for Manager/HR/Admin) */}
      {isSupervisor && (
        <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
          <div className="flex justify-between items-center border-b border-border pb-1.5">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">Team Contributions</h3>
            <span className="text-[8px] bg-secondary/10 text-secondary border border-secondary/20 font-bold px-1.5 py-0.5 rounded-full">
              Manager Panel
            </span>
          </div>

          <div className="divide-y divide-border">
            {logs.filter(l => l.employeeId !== 'emp-1').map((log) => (
              <div key={log.id} className="py-2.5 space-y-1.5 text-xs">
                <div className="flex justify-between items-center">
                  <div className="font-bold text-foreground">{log.employeeName}</div>
                  <div className="text-[9px] text-muted-foreground">{log.date}</div>
                </div>
                <div className="text-[10px] text-foreground font-medium flex items-center gap-1">
                  <FolderOpen className="w-3.5 h-3.5 text-muted-foreground" />
                  <span>{log.project} • <strong className="text-secondary">{log.hours} hrs</strong></span>
                </div>
                <p className="text-[10px] italic text-muted-foreground leading-relaxed">"{log.description}"</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Personal Activity History List */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5">My Activity History</h3>
        
        <div className="divide-y divide-border">
          {personalLogs.map((log) => (
            <div key={log.id} className="py-2.5 space-y-1.5 text-xs">
              <div className="flex justify-between items-center">
                <div className="font-bold text-foreground truncate max-w-[190px]">{log.project}</div>
                <div className="text-[9px] text-muted-foreground">{log.date}</div>
              </div>
              <div className="text-[10px] text-foreground font-medium flex justify-between">
                <span className="flex items-center gap-1 text-muted-foreground text-[9px]">
                  <Clock className="w-3.5 h-3.5" />
                  Hours Allocation
                </span>
                <strong className="text-primary">{log.hours} hrs</strong>
              </div>
              <p className="text-[10px] italic text-muted-foreground leading-relaxed">"{log.description}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
