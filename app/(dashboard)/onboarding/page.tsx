'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  mockOnboardingTasks, 
  mockWelcomeMessages, 
  mockRelocationSupport, 
  mockTeamIntroductions, 
  OnboardingTask 
} from '../../../lib/mock-data/onboarding';
import { 
  CheckSquare, 
  Video, 
  MapPin, 
  User, 
  Users, 
  Ticket, 
  ShieldAlert, 
  Sparkles, 
  Clock, 
  RefreshCw 
} from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();
  const [tasks, setTasks] = useState<OnboardingTask[]>(mockOnboardingTasks);
  const [relocation] = useState(mockRelocationSupport);
  const [teamIntros] = useState(mockTeamIntroductions);
  const [welcomeMsgs] = useState(mockWelcomeMessages);
  const [selectedPhase, setSelectedPhase] = useState<'All' | 'Pre-joining' | 'Day-1' | 'Week-1' | 'Week-2' | 'Month-1'>('All');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleToggleTask = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' } : t));
  };

  const handleCompleteOnboarding = () => {
    triggerToast("Updating profile... Onboarding flagged as completed!");
    setTimeout(() => {
      router.push('/');
    }, 1500);
  };

  // Calculations
  const completedCount = tasks.filter(t => t.status === 'Completed').length;
  const progressPercent = Math.round((completedCount / tasks.length) * 100);

  const filteredTasks = selectedPhase === 'All' 
    ? tasks 
    : tasks.filter(t => t.phase === selectedPhase);

  return (
    <div className="space-y-4 animate-fade-in relative">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 w-[340px] bg-foreground text-background text-xs py-2 px-3 rounded-xl shadow-xl z-50 flex items-center gap-2 border border-border animate-slide-in">
          <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          <span className="flex-1 font-semibold">{toastMessage}</span>
        </div>
      )}

      <div className="flex items-center justify-between border-b border-border pb-1.5">
        <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">New Hire Onboarding</h2>
        <span className="text-[10px] text-muted-foreground font-semibold">Welcome Pack</span>
      </div>

      {/* Progress tracker */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-2.5">
        <div className="flex justify-between items-center text-xs">
          <span className="font-extrabold text-foreground">Onboarding Progress</span>
          <span className="font-black text-primary">{progressPercent}%</span>
        </div>
        <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
          <div className="bg-primary h-full rounded-full transition-all" style={{ width: `${progressPercent}%` }} />
        </div>
        <div className="text-[9px] text-muted-foreground">
          {completedCount} of {tasks.length} core checklists checked off
        </div>
      </div>

      {/* Welcome Messages Feed */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">Welcome Notes</h3>
        
        <div className="space-y-3">
          {welcomeMsgs.map((note) => (
            <div key={note.id} className="border border-border p-3 rounded-xl bg-muted/10 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <img src={note.avatarUrl} alt={note.senderName} className="w-7 h-7 rounded-full object-cover border" />
                  <div>
                    <div className="font-bold text-foreground">{note.senderName}</div>
                    <div className="text-[8px] text-muted-foreground leading-none">{note.senderRole}</div>
                  </div>
                </div>

                {note.hasVideo && (
                  <span className="text-[8px] bg-destructive/10 text-destructive border border-destructive/20 font-bold px-2 py-0.5 rounded-full flex items-center gap-1 uppercase leading-none">
                    <Video className="w-2.5 h-2.5" />
                    Video Intro
                  </span>
                )}
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed italic">"{note.message}"</p>
            </div>
          ))}
        </div>
      </div>

      {/* Relocation panel details */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-primary" />
          Relocation & Travel Desk
        </h3>

        <div className="space-y-2 text-xs">
          <div>
            <span className="text-[8px] text-muted-foreground uppercase font-bold">Visa Status</span>
            <div className="font-bold text-foreground mt-0.5">{relocation.visaStatus}</div>
          </div>
          <div>
            <span className="text-[8px] text-muted-foreground uppercase font-bold">Accommodation</span>
            <div className="font-bold text-foreground mt-0.5">{relocation.accommodationDetails}</div>
          </div>
          <div>
            <span className="text-[8px] text-muted-foreground uppercase font-bold">Local Buddy</span>
            <div className="font-bold text-primary mt-0.5">
              {relocation.localBuddyName} ({relocation.localBuddyContact})
            </div>
          </div>

          <div className="border-t border-border pt-2 mt-2">
            <span className="text-[8px] text-muted-foreground uppercase font-bold block mb-1">Support Tickets</span>
            <div className="space-y-1.5">
              {relocation.tickets.map((t) => (
                <div key={t.id} className="flex justify-between items-center bg-muted/40 p-1.5 rounded-lg border border-border/80 text-[10px]">
                  <span className="font-semibold text-foreground truncate max-w-[170px]">{t.subject}</span>
                  <span className={`px-1.5 py-0.5 rounded-full text-[8px] font-bold ${
                    t.status === 'Resolved' ? 'bg-success/15 text-success' : 'bg-warning/15 text-warning'
                  }`}>
                    {t.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Team introductions profiles */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5 flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-secondary" />
          Meet Your Team Buddies
        </h3>

        <div className="space-y-3">
          {teamIntros.map((team) => (
            <div key={team.id} className="border border-border p-3 rounded-xl bg-muted/5 space-y-2.5">
              <div className="flex items-center gap-2">
                <img src={team.avatarUrl} alt={team.name} className="w-7 h-7 rounded-full object-cover border" />
                <div>
                  <div className="text-xs font-bold text-foreground leading-none">{team.name}</div>
                  <span className="text-[8px] text-muted-foreground">{team.role}</span>
                </div>
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed">"{team.bio}"</p>
              
              <div className="flex flex-wrap gap-1">
                {team.expertise.map((exp, i) => (
                  <span key={i} className="text-[8px] bg-secondary/10 border border-secondary/20 text-secondary font-bold px-2 py-0.5 rounded-full">
                    {exp}
                  </span>
                ))}
              </div>

              <div className="text-[9px] bg-background border border-border/80 p-2 rounded-lg text-muted-foreground leading-relaxed">
                <strong>Fun fact:</strong> {team.funFact}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Phase checklist */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <div className="flex justify-between items-center border-b border-border pb-1.5">
          <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">Phased Roadmaps</h3>
          
          <select
            value={selectedPhase}
            onChange={(e) => setSelectedPhase(e.target.value as typeof selectedPhase)}
            className="p-1 border border-border rounded-lg bg-muted/40 text-[9px] font-bold focus:outline-none"
          >
            <option value="All">All Phases</option>
            <option value="Pre-joining">Pre-joining</option>
            <option value="Day-1">Day-1</option>
            <option value="Week-1">Week-1</option>
            <option value="Week-2">Week-2</option>
            <option value="Month-1">Month-1</option>
          </select>
        </div>

        <div className="space-y-2.5">
          {filteredTasks.map((t) => (
            <div
              key={t.id}
              onClick={() => handleToggleTask(t.id)}
              className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer select-none transition-colors ${
                t.status === 'Completed'
                  ? 'border-success/30 bg-success/5 text-foreground'
                  : 'border-border bg-muted/20 hover:bg-muted/40 text-muted-foreground'
              }`}
            >
              <CheckSquare className={`w-4 h-4 mt-0.5 flex-shrink-0 ${t.status === 'Completed' ? 'text-success' : 'text-muted-foreground/60'}`} />
              <div className="text-xs flex-1 min-w-0">
                <div className={`font-bold leading-tight ${t.status === 'Completed' ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                  {t.title}
                </div>
                <div className="text-[8px] text-muted-foreground mt-1 flex justify-between">
                  <span>Due: {t.dueDate} • By: {t.assignee}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[7px] font-bold uppercase ${
                    t.priority === 'High' 
                      ? 'bg-destructive/10 text-destructive' 
                      : t.priority === 'Medium'
                        ? 'bg-warning/10 text-warning'
                        : 'bg-primary/10 text-primary'
                  }`}>
                    {t.priority}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Onboarding Complete Action */}
      <div className="border-t border-border pt-4">
        <button
          onClick={handleCompleteOnboarding}
          className="w-full py-2.5 bg-gradient-to-r from-success to-emerald-600 hover:opacity-95 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md"
        >
          <User className="w-4 h-4" />
          Mark Onboarding Complete
        </button>
      </div>
    </div>
  );
}
