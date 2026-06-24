'use client';

import React, { useState } from 'react';
import { useRole } from '../../../context/RoleContext';
import { mockLeaveTypes, mockLeaveBalances, mockLeaveRequests, LeaveRequest, LeaveType } from '../../../lib/mock-data/leave';
import { Calendar, Plus, Check, X, ShieldAlert, Sparkles, Settings } from 'lucide-react';

export default function LeavePage() {
  const { role } = useRole();
  
  // States
  const [balances, setBalances] = useState(mockLeaveBalances['emp-1'] || []);
  const [requests, setRequests] = useState<LeaveRequest[]>(mockLeaveRequests);
  const [leaveTypes, setLeaveTypes] = useState<LeaveType[]>(mockLeaveTypes);

  // Form State
  const [selectedTypeCode, setSelectedTypeCode] = useState('AL');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [halfDay, setHalfDay] = useState(false);
  const [reason, setReason] = useState('');
  
  // Approval Comment State
  const [comments, setComments] = useState<Record<string, string>>({});

  const handleApplyLeave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || !endDate || !reason) return;

    const leaveType = leaveTypes.find(t => t.code === selectedTypeCode)!;
    const days = halfDay ? 0.5 : Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24)) + 1;

    const newRequest: LeaveRequest = {
      id: `lr-${Date.now()}`,
      employeeId: 'emp-1',
      employeeName: 'Priya Sharma',
      leaveTypeCode: selectedTypeCode,
      leaveTypeName: leaveType.name,
      startDate,
      endDate,
      halfDay,
      totalDays: days,
      reason,
      status: 'Pending',
      appliedDate: new Date().toISOString().split('T')[0]
    };

    setRequests(prev => [newRequest, ...prev]);
    
    // Clear form
    setStartDate('');
    setEndDate('');
    setHalfDay(false);
    setReason('');
  };

  const handleApprove = (id: string) => {
    const comment = comments[id] || 'Approved';
    setRequests(prev => prev.map(req => {
      if (req.id === id) {
        // Adjust balance if it's the current user, or just update status
        if (req.employeeId === 'emp-1') {
          setBalances(bals => bals.map(b => {
            if (b.leaveTypeCode === req.leaveTypeCode) {
              const updatedUsed = b.used + req.totalDays;
              return { ...b, used: updatedUsed, remaining: b.total - updatedUsed };
            }
            return b;
          }));
        }
        return { ...req, status: 'Approved', managerComment: comment };
      }
      return req;
    }));
  };

  const handleReject = (id: string) => {
    const comment = comments[id] || 'Rejected';
    setRequests(prev => prev.map(req => {
      if (req.id === id) {
        return { ...req, status: 'Rejected', managerComment: comment };
      }
      return req;
    }));
  };

  const handleCommentChange = (id: string, text: string) => {
    setComments(prev => ({ ...prev, [id]: text }));
  };

  // Policy edit state
  const handleUpdatePolicy = (code: string, newTotal: number) => {
    setLeaveTypes(prev => prev.map(t => t.code === code ? { ...t, totalDays: newTotal } : t));
    // update balances
    setBalances(bals => bals.map(b => b.leaveTypeCode === code ? { ...b, total: newTotal, remaining: newTotal - b.used } : b));
  };

  const isSupervisor = ['manager', 'hr', 'admin'].includes(role);
  const isHR = role === 'hr';

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Leave Management</h2>
        <span className="text-[10px] text-muted-foreground font-semibold">Balance Portal</span>
      </div>

      {/* Balance Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        {balances.map((b) => (
          <div key={b.leaveTypeCode} className="bg-background border border-border rounded-xl p-3 shadow-soft flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-foreground">{b.leaveTypeName}</span>
              <span className="text-[8px] bg-muted text-muted-foreground px-1.5 py-0.5 rounded-full font-bold uppercase">
                {b.leaveTypeCode}
              </span>
            </div>
            <div className="flex items-baseline gap-1 mt-2.5">
              <span className="text-lg font-black text-foreground">{b.remaining}</span>
              <span className="text-[10px] text-muted-foreground">/ {b.total} left</span>
            </div>
            <div className="w-full bg-muted h-1 rounded-full overflow-hidden mt-2">
              <div 
                className="bg-primary h-full rounded-full" 
                style={{ width: `${(b.remaining / b.total) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Apply Leave Form */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5 flex items-center gap-1.5">
          <Plus className="w-3.5 h-3.5 text-primary" />
          Request Time Off
        </h3>

        <form onSubmit={handleApplyLeave} className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Leave Type</label>
              <select
                value={selectedTypeCode}
                onChange={(e) => setSelectedTypeCode(e.target.value)}
                className="w-full p-2 border border-border rounded-xl bg-muted/40 font-medium focus:outline-none"
              >
                {leaveTypes.map(t => (
                  <option key={t.code} value={t.code}>{t.name}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 font-medium text-foreground cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={halfDay}
                  onChange={(e) => setHalfDay(e.target.checked)}
                  className="rounded border-border text-primary focus:ring-primary w-3.5 h-3.5"
                />
                <span>Half-day Type</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Start Date</label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full p-2 border border-border rounded-xl bg-muted/40 font-medium focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">End Date</label>
              <input
                type="date"
                required
                disabled={halfDay}
                value={halfDay ? startDate : endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full p-2 border border-border rounded-xl bg-muted/40 font-medium focus:outline-none disabled:opacity-50"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Reason / Comments</label>
            <textarea
              required
              rows={2}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Provide a detailed cover note..."
              className="w-full p-2 border border-border rounded-xl bg-muted/40 font-medium focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-primary text-primary-foreground font-bold rounded-xl text-xs shadow-soft hover:bg-primary/95 transition-all"
          >
            Submit Leave Request
          </button>
        </form>
      </div>

      {/* Leave Approval Queue (Supervisor, HR, Admin) */}
      {isSupervisor && (
        <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
          <div className="flex justify-between items-center border-b border-border pb-1.5">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 text-secondary" />
              Approvals Queue
            </h3>
            <span className="text-[8px] bg-secondary/10 text-secondary border border-secondary/20 font-bold px-1.5 py-0.5 rounded-full">
              Manager Panel
            </span>
          </div>

          <div className="space-y-3 divide-y divide-border">
            {requests.filter(r => r.status === 'Pending' && r.employeeId !== 'emp-1').length === 0 ? (
              <div className="text-center py-4 text-[10px] text-muted-foreground">
                No leave approvals pending review.
              </div>
            ) : (
              requests
                .filter(r => r.status === 'Pending' && r.employeeId !== 'emp-1')
                .map((req) => (
                  <div key={req.id} className="pt-3 first:pt-0 space-y-2">
                    <div className="flex justify-between items-start text-xs">
                      <div>
                        <div className="font-bold text-foreground">{req.employeeName}</div>
                        <div className="text-[9px] text-muted-foreground">
                          {req.leaveTypeName} • {req.totalDays} day{req.totalDays > 1 ? 's' : ''} ({req.startDate})
                        </div>
                        <p className="text-[10px] italic text-muted-foreground mt-1">"{req.reason}"</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Add optional comment..."
                        value={comments[req.id] || ''}
                        onChange={(e) => handleCommentChange(req.id, e.target.value)}
                        className="flex-1 px-2.5 py-1 border border-border bg-muted/40 rounded-lg text-[10px] focus:outline-none"
                      />
                      <button
                        onClick={() => handleApprove(req.id)}
                        className="p-1.5 bg-success hover:bg-success/95 text-white rounded-lg"
                        aria-label="Approve Request"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleReject(req.id)}
                        className="p-1.5 bg-destructive hover:bg-destructive/95 text-white rounded-lg"
                        aria-label="Reject Request"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      )}

      {/* HR Policy Configuration Panel */}
      {isHR && (
        <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
          <div className="flex justify-between items-center border-b border-border pb-1.5">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
              <Settings className="w-3.5 h-3.5 text-accent" />
              HR Policy Config
            </h3>
            <span className="text-[8px] bg-accent/10 text-accent border border-accent/20 font-bold px-1.5 py-0.5 rounded-full">
              Entitlements
            </span>
          </div>

          <div className="space-y-2.5">
            {leaveTypes.map((t) => (
              <div key={t.code} className="flex justify-between items-center text-xs">
                <span className="font-semibold text-foreground">{t.name} ({t.code})</span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    value={t.totalDays}
                    onChange={(e) => handleUpdatePolicy(t.code, parseInt(e.target.value) || 0)}
                    className="w-12 text-center p-1 border border-border rounded-md bg-muted/40 text-[10px] font-bold"
                  />
                  <span className="text-[9px] text-muted-foreground">days/yr</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Personal Leave History */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5">Personal History</h3>
        
        <div className="divide-y divide-border">
          {requests
            .filter(r => r.employeeId === 'emp-1')
            .map((req) => (
              <div key={req.id} className="py-2.5 flex justify-between items-start text-xs">
                <div>
                  <div className="font-bold text-foreground">{req.leaveTypeName}</div>
                  <div className="text-[9px] text-muted-foreground mt-0.5">
                    {req.startDate} to {req.endDate} • {req.totalDays} day{req.totalDays > 1 ? 's' : ''}
                  </div>
                  {req.managerComment && (
                    <div className="text-[9px] text-muted-foreground italic mt-0.5 bg-muted/30 px-1.5 py-0.5 rounded-md border border-border/50">
                      Reply: {req.managerComment}
                    </div>
                  )}
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                  req.status === 'Approved' 
                    ? 'bg-success/15 text-success border border-success/20' 
                    : req.status === 'Pending'
                      ? 'bg-warning/15 text-warning border border-warning/20'
                      : 'bg-destructive/15 text-destructive border border-destructive/20'
                }`}>
                  {req.status}
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
