'use client';

import React, { useState } from 'react';
import { useRole } from '../../../context/RoleContext';
import { mockJobPostings, mockCandidates, JobPosting, Candidate, CandidateStatus } from '../../../lib/mock-data/recruitment';
import { Briefcase, Users, Star, Calendar, Check, X, ShieldAlert, Sparkles, Clock, RefreshCw } from 'lucide-react';

export default function RecruitmentPage() {
  const { role } = useRole();
  const [jobs, setJobs] = useState<JobPosting[]>(mockJobPostings);
  const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates);
  
  // States
  const [activeTab, setActiveTab] = useState<'jobs' | 'candidates'>('jobs');
  const [activeCandidate, setActiveCandidate] = useState<Candidate | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Interview Schedule Sub-form State
  const [interviewDate, setInterviewDate] = useState('');
  const [isScheduling, setIsScheduling] = useState(false);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleApply = (title: string) => {
    triggerToast(`Application submitted for: ${title}! HR will review.`);
  };

  const handleUpdateStatus = (candidateId: string, nextStatus: CandidateStatus) => {
    setCandidates(prev => prev.map(c => c.id === candidateId ? { ...c, status: nextStatus } : c));
    if (activeCandidate && activeCandidate.id === candidateId) {
      setActiveCandidate(prev => prev ? { ...prev, status: nextStatus } : null);
    }
    triggerToast(`Candidate status updated to: ${nextStatus}`);
  };

  const handleScheduleInterview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!interviewDate || !activeCandidate) return;

    setIsScheduling(true);
    triggerToast("Scheduling interview slot...");

    setTimeout(() => {
      setIsScheduling(false);
      const timeStr = interviewDate.replace('T', ' ');
      setCandidates(prev => prev.map(c => 
        c.id === activeCandidate.id 
          ? { ...c, status: 'interview-scheduled', interviewTime: timeStr } 
          : c
      ));
      setActiveCandidate(prev => prev ? { ...prev, status: 'interview-scheduled', interviewTime: timeStr } : null);
      setInterviewDate('');
      triggerToast(`Interview scheduled for ${timeStr}! Email invite sent.`);
    }, 1200);
  };

  const isHRAdmin = ['hr', 'admin', 'manager'].includes(role);

  // Employee read-only view
  if (!isHRAdmin) {
    return (
      <div className="space-y-4 animate-fade-in relative">
        {toastMessage && (
          <div className="fixed top-16 left-1/2 -translate-x-1/2 w-[340px] bg-foreground text-background text-xs py-2 px-3 rounded-xl shadow-xl z-50 flex items-center gap-2 border border-border animate-slide-in">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="flex-1 font-semibold">{toastMessage}</span>
          </div>
        )}

        <div className="flex items-center justify-between border-b border-border pb-2">
          <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Internal Job Postings</h2>
          <span className="text-[10px] text-muted-foreground font-semibold">Careers Portal</span>
        </div>

        <div className="space-y-3">
          {jobs.filter(j => j.status === 'Open').map((job) => (
            <div key={job.id} className="bg-background border border-border p-4 rounded-2xl shadow-soft space-y-3">
              <div className="flex justify-between items-start text-xs">
                <div>
                  <h3 className="font-bold text-foreground leading-tight">{job.title}</h3>
                  <span className="text-[8px] uppercase tracking-wider text-muted-foreground font-semibold block mt-1">
                    {job.department} • {job.location}
                  </span>
                </div>
                <span className="text-[8px] bg-primary/10 text-primary font-bold px-2 py-0.5 rounded-full uppercase leading-none">
                  {job.type}
                </span>
              </div>
              <p className="text-[10px] text-muted-foreground">Looking for candidates with {job.experience} experience. Active reviews going on.</p>
              <button
                onClick={() => handleApply(job.title)}
                className="w-full py-1.5 bg-primary text-primary-foreground font-bold rounded-xl text-[10px] shadow-md hover:bg-primary/95 transition-all"
              >
                Apply for this role
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Supervisor HR/Admin view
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
        <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Recruitment Board</h2>
        
        {/* Toggle navigation tab */}
        <div className="flex bg-muted/60 p-0.5 rounded-full border border-border">
          <button
            onClick={() => setActiveTab('jobs')}
            className={`px-3 py-1 rounded-full text-[9px] font-bold transition-all ${
              activeTab === 'jobs' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Job Roles
          </button>
          <button
            onClick={() => setActiveTab('candidates')}
            className={`px-3 py-1 rounded-full text-[9px] font-bold transition-all ${
              activeTab === 'candidates' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Candidates
          </button>
        </div>
      </div>

      {/* Tab content: Jobs */}
      {activeTab === 'jobs' && (
        <div className="space-y-3">
          {jobs.map((job) => (
            <div key={job.id} className="bg-background border border-border p-4 rounded-2xl shadow-soft space-y-3">
              <div className="flex justify-between items-start text-xs">
                <div>
                  <h3 className="font-bold text-foreground leading-tight">{job.title}</h3>
                  <span className="text-[8px] uppercase tracking-wider text-muted-foreground font-bold mt-1.5 block">
                    {job.department} • {job.location}
                  </span>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold ${
                  job.status === 'Open' ? 'bg-success/15 text-success' : 'bg-muted text-muted-foreground'
                }`}>
                  {job.status}
                </span>
              </div>

              {/* Applicant counter panel */}
              <div className="grid grid-cols-3 gap-2 bg-muted/20 border border-border p-2.5 rounded-xl text-center text-xs">
                <div>
                  <div className="text-[8px] text-muted-foreground uppercase font-bold">Applicants</div>
                  <div className="text-foreground font-black mt-0.5">{job.applicantCount}</div>
                </div>
                <div>
                  <div className="text-[8px] text-muted-foreground uppercase font-bold">Shortlisted</div>
                  <div className="text-primary font-black mt-0.5">{job.shortlistedCount}</div>
                </div>
                <div>
                  <div className="text-[8px] text-muted-foreground uppercase font-bold">Interviews</div>
                  <div className="text-secondary font-black mt-0.5">{job.interviewingCount}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab content: Candidates */}
      {activeTab === 'candidates' && (
        <div className="space-y-3">
          {candidates.map((cand) => (
            <div
              key={cand.id}
              onClick={() => setActiveCandidate(cand)}
              className="bg-background border border-border p-3.5 rounded-2xl shadow-soft hover:border-primary/45 cursor-pointer transition-all space-y-2.5"
            >
              <div className="flex justify-between items-start text-xs">
                <div>
                  <div className="font-bold text-foreground leading-tight">{cand.name}</div>
                  <span className="text-[8px] text-muted-foreground font-semibold mt-0.5 block">
                    Target: {cand.jobTitle}
                  </span>
                </div>
                <div className="flex items-center gap-0.5 text-amber-500 font-bold text-[10px]">
                  <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                  <span>{cand.rating}</span>
                </div>
              </div>

              <div className="flex justify-between items-center border-t border-border pt-2 text-[10px]">
                <span className="text-muted-foreground">Exp: {cand.experienceYears} Years</span>
                <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider ${
                  cand.status === 'offer-extended' || cand.status === 'hired'
                    ? 'bg-success/15 text-success border border-success/20'
                    : cand.status === 'interview-scheduled' || cand.status === 'interviewed'
                      ? 'bg-secondary/15 text-secondary border border-secondary/20'
                      : cand.status === 'rejected'
                        ? 'bg-destructive/15 text-destructive border border-destructive/20'
                        : 'bg-warning/15 text-warning border border-warning/20'
                }`}>
                  {cand.status.replace('-', ' ')}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Candidate Details & Scheduling Modal */}
      {activeCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/60 backdrop-blur-sm p-4">
          <div className="bg-background border border-border w-full max-w-[340px] rounded-2xl shadow-2xl overflow-hidden animate-slide-in flex flex-col max-h-[500px]">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-primary to-secondary p-4 text-white flex items-center justify-between">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider leading-none">
                  Candidate Profile
                </h3>
                <span className="text-[9px] opacity-90 block mt-1.5">{activeCandidate.name}</span>
              </div>
              <button
                onClick={() => {
                  setActiveCandidate(null);
                  setInterviewDate('');
                }}
                className="p-1 rounded-full hover:bg-white/10 text-white transition-colors"
                aria-label="Close profile"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Scroll Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
              {/* Core Specs */}
              <div className="grid grid-cols-2 gap-2.5 bg-muted/40 border border-border p-2.5 rounded-xl">
                <div>
                  <span className="text-[8px] text-muted-foreground uppercase font-bold">Target Salary</span>
                  <div className="font-extrabold text-foreground">{activeCandidate.expectedSalary}</div>
                </div>
                <div>
                  <span className="text-[8px] text-muted-foreground uppercase font-bold">Notice Period</span>
                  <div className="font-extrabold text-foreground">{activeCandidate.noticePeriodDays} Days</div>
                </div>
              </div>

              {/* Skills */}
              <div>
                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest block border-b border-border pb-1 mb-2">Technical Skills</span>
                <div className="flex flex-wrap gap-1.5">
                  {activeCandidate.skills.map((s, i) => (
                    <span key={i} className="bg-primary/10 border border-primary/20 text-primary text-[9px] font-bold px-2.5 py-0.5 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* HR Notes */}
              <div>
                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest block border-b border-border pb-1 mb-2">Reviewer Notes</span>
                <p className="text-[10px] text-muted-foreground italic leading-relaxed">"{activeCandidate.notes}"</p>
              </div>

              {/* Lifecycle Actions */}
              <div>
                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest block border-b border-border pb-1 mb-2">Workflow Stages</span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => handleUpdateStatus(activeCandidate.id, 'screening')}
                    className="py-1 border border-border rounded-lg text-[9px] font-bold hover:bg-muted"
                  >
                    Screening
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(activeCandidate.id, 'shortlisted')}
                    className="py-1 border border-border rounded-lg text-[9px] font-bold hover:bg-muted"
                  >
                    Shortlist
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(activeCandidate.id, 'offer-extended')}
                    className="py-1 bg-success/15 border border-success/30 text-success rounded-lg text-[9px] font-bold hover:bg-success/20"
                  >
                    Extend Offer
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(activeCandidate.id, 'rejected')}
                    className="py-1 bg-destructive/15 border border-destructive/30 text-destructive rounded-lg text-[9px] font-bold hover:bg-destructive/20"
                  >
                    Reject
                  </button>
                </div>
              </div>

              {/* Interview Scheduling Component */}
              <div className="border-t border-border pt-3.5 space-y-2">
                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest block">Schedule Interview Slot</span>
                
                {activeCandidate.interviewTime && (
                  <div className="bg-secondary/10 border border-secondary/20 p-2 rounded-xl flex items-center gap-2 text-secondary font-bold text-[9px]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Slot: {activeCandidate.interviewTime}</span>
                  </div>
                )}

                <form onSubmit={handleScheduleInterview} className="flex gap-2">
                  <input
                    type="datetime-local"
                    required
                    value={interviewDate}
                    onChange={(e) => setInterviewDate(e.target.value)}
                    className="flex-1 p-1.5 border border-border rounded-xl bg-muted/40 font-semibold text-[10px] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isScheduling}
                    className="px-3 bg-secondary hover:bg-secondary/95 text-white font-bold rounded-xl text-[9px] shadow-sm flex items-center gap-1"
                  >
                    {isScheduling ? 'Sending...' : 'Schedule'}
                  </button>
                </form>
              </div>
            </div>

            {/* Modal Action Footer */}
            <div className="p-3 bg-muted/20 border-t border-border">
              <button
                onClick={() => {
                  setActiveCandidate(null);
                  setInterviewDate('');
                }}
                className="w-full py-2 bg-primary hover:bg-primary/95 text-primary-foreground font-bold rounded-xl text-xs shadow-md"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
