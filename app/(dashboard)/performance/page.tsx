'use client';

import React, { useState } from 'react';
import { useRole } from '../../../context/RoleContext';
import { mockOKRs, mockGoals, mockPerformanceReviews, Goal, OKR, PerformanceReview } from '../../../lib/mock-data/performance';
import { TrendingUp, Target, Plus, Check, Star, RefreshCw, Sparkles, ChevronDown } from 'lucide-react';

export default function PerformancePage() {
  const { role } = useRole();
  const [goals, setGoals] = useState<Goal[]>(mockGoals);
  const [okrs, setOkrs] = useState<OKR[]>(mockOKRs);
  const [reviews, setReviews] = useState<PerformanceReview[]>(mockPerformanceReviews);

  // Self assessment states
  const [rating, setRating] = useState(4);
  const [comments, setComments] = useState('');
  const [competency, setCompetency] = useState('Technical Delivery');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleUpdateKR = (okrId: string, krId: string, value: number) => {
    setOkrs(prev => prev.map(o => {
      if (o.id === okrId) {
        const updatedKRs = o.keyResults.map(k => k.id === krId ? { ...k, current: value } : k);
        const avgProgress = Math.round(updatedKRs.reduce((acc, curr) => acc + (curr.current / curr.target) * 100, 0) / updatedKRs.length);
        return { ...o, keyResults: updatedKRs, progress: avgProgress };
      }
      return o;
    }));
  };

  const handleSubmitSelfReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comments) return;

    setIsSubmitting(true);
    triggerToast("Submitting Q2 self-assessment review...");

    setTimeout(() => {
      setIsSubmitting(false);
      triggerToast("Q2 Self-assessment submitted successfully!");

      setReviews(prev => prev.map(rev => {
        if (rev.employeeId === 'emp-1' && rev.cycle === 'Q2 2026') {
          return {
            ...rev,
            status: 'Submitted',
            selfRating: rating,
            selfComment: comments
          };
        }
        return rev;
      }));

      setComments('');
    }, 1200);
  };

  // Goal Creation State
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalType, setNewGoalType] = useState<Goal['type']>('Individual');
  const [newGoalDue, setNewGoalDue] = useState('');

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle || !newGoalDue) return;

    const newG: Goal = {
      id: `goal-${Date.now()}`,
      employeeId: 'emp-1',
      title: newGoalTitle,
      type: newGoalType,
      target: '100% Complete',
      current: 'Not Started',
      progress: 0,
      dueDate: newGoalDue
    };

    setGoals(prev => [...prev, newG]);
    setNewGoalTitle('');
    setNewGoalDue('');
    triggerToast("Goal created successfully.");
  };

  const isSupervisor = ['manager', 'hr', 'admin'].includes(role);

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
        <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Performance</h2>
        <span className="text-[10px] text-muted-foreground font-semibold">Goals & OKRs</span>
      </div>

      {/* Goal Cards */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5 flex items-center gap-1.5">
          <Target className="w-3.5 h-3.5 text-primary" />
          Goals Tracker
        </h3>

        <div className="space-y-2.5">
          {goals.filter(g => g.employeeId === 'emp-1').map((g) => (
            <div key={g.id} className="border border-border p-3 rounded-xl space-y-2 bg-muted/10">
              <div className="flex justify-between items-start text-xs">
                <div>
                  <div className="font-bold text-foreground leading-tight">{g.title}</div>
                  <span className="text-[8px] uppercase tracking-wider text-muted-foreground bg-muted border border-border px-1.5 py-0.5 rounded-full mt-1.5 inline-block font-semibold">
                    {g.type} Goal
                  </span>
                </div>
                <span className="text-[9px] text-muted-foreground font-semibold">Due: {g.dueDate}</span>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[9px] text-muted-foreground font-bold">
                  <span>Progress: {g.current}</span>
                  <span>{g.progress}%</span>
                </div>
                <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary h-full rounded-full transition-all" style={{ width: `${g.progress}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Goal Panel */}
        <form onSubmit={handleAddGoal} className="border-t border-border pt-3.5 space-y-2 text-xs">
          <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Create Custom Goal</span>
          <div className="space-y-2">
            <input
              type="text"
              required
              value={newGoalTitle}
              onChange={(e) => setNewGoalTitle(e.target.value)}
              placeholder="Goal title..."
              className="w-full p-2 border border-border rounded-xl bg-muted/40 font-semibold focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={newGoalType}
                onChange={(e) => setNewGoalType(e.target.value as Goal['type'])}
                className="w-full p-2 border border-border rounded-xl bg-muted/40 font-semibold focus:outline-none"
              >
                <option value="Individual">Individual</option>
                <option value="Departmental">Departmental</option>
                <option value="Company">Company</option>
              </select>
              <input
                type="date"
                required
                value={newGoalDue}
                onChange={(e) => setNewGoalDue(e.target.value)}
                className="w-full p-2 border border-border rounded-xl bg-muted/40 font-semibold focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-1.5 bg-primary text-primary-foreground font-bold rounded-xl text-[10px] shadow-md hover:bg-primary/95 transition-all"
            >
              Add Goal
            </button>
          </div>
        </form>
      </div>

      {/* OKR Sliding Panel */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5 flex items-center gap-1.5">
          <TrendingUp className="w-3.5 h-3.5 text-secondary" />
          My OKRs (Q2)
        </h3>

        {okrs.filter(o => o.employeeId === 'emp-1').map((okr) => (
          <div key={okr.id} className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-foreground leading-tight">{okr.objective}</span>
              <span className="text-[10px] text-secondary font-extrabold">{okr.progress}%</span>
            </div>

            <div className="w-full bg-muted h-1 rounded-full overflow-hidden">
              <div className="bg-secondary h-full rounded-full" style={{ width: `${okr.progress}%` }} />
            </div>

            <div className="space-y-2.5 pt-1.5">
              {okr.keyResults.map((kr) => (
                <div key={kr.id} className="bg-muted/15 border border-border p-2.5 rounded-xl space-y-2 text-xs">
                  <div className="flex justify-between text-[10px] font-bold text-foreground">
                    <span className="max-w-[180px] leading-tight">{kr.title}</span>
                    <span className="text-muted-foreground font-extrabold">{kr.current} / {kr.target} {kr.unit}</span>
                  </div>
                  {/* Slider to update KR in real-time */}
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="0"
                      max={kr.target}
                      value={kr.current}
                      onChange={(e) => handleUpdateKR(okr.id, kr.id, parseInt(e.target.value) || 0)}
                      className="flex-1 accent-secondary cursor-pointer h-1 bg-muted rounded-full"
                    />
                    <span className="text-[8px] font-bold text-muted-foreground bg-muted px-1.5 py-0.5 rounded-md border">
                      Drag Slider
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Self Assessment Form */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5">Self-Assessment Forms</h3>

        <form onSubmit={handleSubmitSelfReview} className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Competency Area</label>
              <select
                value={competency}
                onChange={(e) => setCompetency(e.target.value)}
                className="w-full p-2 border border-border rounded-xl bg-muted/40 font-semibold focus:outline-none"
              >
                <option value="Technical Delivery">Technical Delivery</option>
                <option value="Collaboration & Teamwork">Collaboration & Teamwork</option>
                <option value="Punctuality & Presence">Punctuality & Presence</option>
                <option value="Proactivity & Innovation">Proactivity & Innovation</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Self-Rating</label>
              <div className="flex items-center gap-1.5 h-[34px]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="focus:outline-none text-amber-400 hover:scale-110 transition-transform"
                    aria-label={`Rate ${star} star`}
                  >
                    <Star className={`w-4 h-4 ${rating >= star ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/30'}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Detailed Comments</label>
            <textarea
              required
              rows={2}
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="What did you achieve in Q2 2026? Write here..."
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
                Submitting review...
              </>
            ) : (
              'Submit Self-Review'
            )}
          </button>
        </form>
      </div>

      {/* Team Reviews Table (Supervisor, HR, Admin) */}
      {isSupervisor && (
        <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
          <div className="flex justify-between items-center border-b border-border pb-1.5">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">Team Review Status</h3>
            <span className="text-[8px] bg-secondary/10 text-secondary border border-secondary/20 font-bold px-1.5 py-0.5 rounded-full">
              Manager Panel
            </span>
          </div>

          <div className="divide-y divide-border">
            {reviews.filter(r => r.employeeId !== 'emp-1').map((rev) => (
              <div key={rev.id} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-foreground">{rev.employeeName}</div>
                  <div className="text-[9px] text-muted-foreground mt-0.5">Cycle: {rev.cycle}</div>
                </div>
                <div className="flex items-center gap-2">
                  {rev.rating > 0 ? (
                    <div className="flex items-center gap-0.5 text-amber-500 font-bold text-[10px]">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      <span>{rev.rating}</span>
                    </div>
                  ) : (
                    <span className="text-[9px] text-muted-foreground">Review Draft</span>
                  )}
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                    rev.status === 'Completed' 
                      ? 'bg-success/15 text-success border border-success/20' 
                      : rev.status === 'Submitted'
                        ? 'bg-warning/15 text-warning border border-warning/20'
                        : 'bg-muted text-muted-foreground border border-border'
                  }`}>
                    {rev.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Performance Cycles History */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5">Review Cycles History</h3>
        
        <div className="space-y-2.5">
          {reviews
            .filter(r => r.employeeId === 'emp-1' && r.status === 'Completed')
            .map((rev) => (
              <div key={rev.id} className="border border-border p-3 rounded-xl bg-muted/10 space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-foreground">{rev.cycle} Review Cycle</span>
                  <div className="flex items-center gap-0.5 bg-amber-400/10 text-amber-600 px-2 py-0.5 rounded-full border border-amber-400/20 font-extrabold text-[10px]">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    <span>{rev.rating} rating</span>
                  </div>
                </div>
                {rev.managerComment && (
                  <p className="text-[9px] text-muted-foreground leading-relaxed italic bg-background p-2 rounded-lg border border-border/60">
                    <strong>Manager feedback:</strong> "{rev.managerComment}"
                  </p>
                )}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
