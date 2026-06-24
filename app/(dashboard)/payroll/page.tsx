'use client';

import React, { useState } from 'react';
import { useRole } from '../../../context/RoleContext';
import { mockPayslips, mockComplianceRecords, Payslip, ComplianceStatus } from '../../../lib/mock-data/payroll';
import { mockEmployees } from '../../../lib/mock-data/employees';
import { FileText, Download, ShieldCheck, Play, Sparkles, X, Activity } from 'lucide-react';

export default function PayrollPage() {
  const { role } = useRole();
  const [payslips, setPayslips] = useState<Record<string, Payslip[]>>(mockPayslips);
  const [compliance, setCompliance] = useState<ComplianceStatus[]>(mockComplianceRecords);
  
  // States for interactive actions
  const [activePayslip, setActivePayslip] = useState<Payslip | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isRunningPayroll, setIsRunningPayroll] = useState(false);
  const [runPeriod, setRunPeriod] = useState('June 2026');

  // Determine current employee context
  const getEmployeeId = () => {
    if (role === 'employee') return 'emp-1';
    if (role === 'manager') return 'emp-2';
    if (role === 'hr') return 'emp-3';
    return 'emp-5'; // admin/US profile
  };

  const empId = getEmployeeId();
  const currentEmp = mockEmployees.find(e => e.id === empId) || mockEmployees[0];
  const empPayslips = payslips[currentEmp.id] || [];

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const handleDownload = (month: string) => {
    triggerToast(`Downloading payslip_${month.replace(' ', '_')}.pdf ...`);
  };

  const handleRunPayroll = (e: React.FormEvent) => {
    e.preventDefault();
    setIsRunningPayroll(true);
    triggerToast(`Initializing payroll processor for ${runPeriod}...`);

    setTimeout(() => {
      setIsRunningPayroll(false);
      triggerToast(`Success: Payroll processed for all employees for ${runPeriod}!`);

      // Add a mock payslip for June 2026 to the active view list
      setPayslips(prev => {
        const copy = { ...prev };
        if (!copy[currentEmp.id]) {
          copy[currentEmp.id] = [];
        }
        // Avoid duplicates
        if (copy[currentEmp.id].some(p => p.month === runPeriod)) return prev;

        const basePayslip = copy[currentEmp.id][0] || {
          id: `pay-${Date.now()}`,
          employeeId: currentEmp.id,
          employeeName: currentEmp.name,
          month: runPeriod,
          currency: currentEmp.currency,
          grossSalary: currentEmp.salary / 12,
          earnings: [{ label: 'Base Salary', amount: currentEmp.salary / 12 }],
          deductions: [{ label: 'Standard Deductions', amount: (currentEmp.salary / 12) * 0.15 }],
          netSalary: (currentEmp.salary / 12) * 0.85,
          status: 'Processed' as const
        };

        const newJunePayslip: Payslip = {
          ...basePayslip,
          id: `pay-${Date.now()}`,
          month: runPeriod,
          status: 'Processed' as const
        };

        copy[currentEmp.id] = [newJunePayslip, ...copy[currentEmp.id]];
        return copy;
      });
    }, 1800);
  };

  const formatCurrency = (val: number, curr: string) => {
    return new Intl.NumberFormat(curr === 'INR' ? 'en-IN' : 'en-US', {
      style: 'currency',
      currency: curr,
      maximumFractionDigits: 0
    }).format(val);
  };

  const isHRAdmin = ['hr', 'admin'].includes(role);

  return (
    <div className="space-y-4 animate-fade-in relative">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 w-[340px] bg-foreground text-background text-xs py-2 px-3 rounded-xl shadow-xl z-50 flex items-center gap-2 border border-border animate-slide-in">
          <Activity className="w-4 h-4 text-primary animate-pulse" />
          <span className="flex-1 font-semibold">{toastMessage}</span>
        </div>
      )}

      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Payroll & Taxes</h2>
        <span className="text-[10px] text-muted-foreground font-semibold">{currentEmp.country} Tier</span>
      </div>

      {/* HR/Admin Run Payroll Panel */}
      {isHRAdmin && (
        <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
          <div className="flex justify-between items-center border-b border-border pb-1.5">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
              <Play className="w-3.5 h-3.5 text-primary" />
              Global Run Process
            </h3>
            <span className="text-[8px] bg-primary/10 text-primary border border-primary/20 font-bold px-1.5 py-0.5 rounded-full">
              System Action
            </span>
          </div>

          <form onSubmit={handleRunPayroll} className="flex gap-2 items-center">
            <select
              value={runPeriod}
              onChange={(e) => setRunPeriod(e.target.value)}
              className="flex-1 p-2 border border-border rounded-xl bg-muted/40 text-xs font-semibold focus:outline-none"
            >
              <option value="June 2026">June 2026</option>
              <option value="July 2026">July 2026</option>
              <option value="August 2026">August 2026</option>
            </select>
            <button
              type="submit"
              disabled={isRunningPayroll}
              className="px-3.5 py-2 bg-primary hover:bg-primary/95 disabled:bg-muted text-primary-foreground font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-md"
            >
              <Play className="w-3 h-3" />
              {isRunningPayroll ? 'Running...' : 'Run Payroll'}
            </button>
          </form>
        </div>
      )}

      {/* Compliance Health Panel */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <div className="flex justify-between items-center border-b border-border pb-1.5">
          <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">Compliance Health</h3>
          <span className="text-[8px] bg-success/10 text-success border border-success/20 font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
            <ShieldCheck className="w-2.5 h-2.5" />
            98% Audit-Ready
          </span>
        </div>

        <div className="space-y-2">
          {compliance
            .filter(c => c.region === (currentEmp.country === 'India' ? 'India' : 'US'))
            .map((comp) => (
              <div key={comp.id} className="flex justify-between items-center text-xs">
                <div>
                  <div className="font-bold text-foreground">{comp.name}</div>
                  <div className="text-[8px] text-muted-foreground">Last Filing: {comp.lastFilingDate}</div>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold ${
                  comp.status === 'Healthy' 
                    ? 'bg-success/15 text-success border border-success/20' 
                    : 'bg-warning/15 text-warning border border-warning/20'
                }`}>
                  {comp.status}
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* Payslip History List */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5">Payslips History</h3>
        
        <div className="divide-y divide-border">
          {empPayslips.length === 0 ? (
            <div className="text-center py-4 text-[10px] text-muted-foreground">
              No payslip logs found for current profile.
            </div>
          ) : (
            empPayslips.map((slip) => (
              <div key={slip.id} className="py-2.5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-muted text-muted-foreground">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground">{slip.month}</div>
                    <div className="text-[9px] text-muted-foreground">
                      Net: {formatCurrency(slip.netSalary, slip.currency)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActivePayslip(slip)}
                    className="px-2.5 py-1 bg-muted hover:bg-muted-foreground/10 text-foreground font-semibold rounded-lg text-[10px] transition-colors"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => handleDownload(slip.month)}
                    className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                    aria-label="Download PDF"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Payslip Detail Modal */}
      {activePayslip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/60 backdrop-blur-sm p-4">
          <div className="bg-background border border-border w-full max-w-[340px] rounded-2xl shadow-2xl overflow-hidden animate-slide-in flex flex-col max-h-[500px]">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-primary to-secondary p-4 text-white flex items-center justify-between">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Payslip Details
                </h3>
                <span className="text-[9px] opacity-80 font-medium">{activePayslip.month} • {activePayslip.employeeName}</span>
              </div>
              <button
                onClick={() => setActivePayslip(null)}
                className="p-1 rounded-full hover:bg-white/10 text-white transition-colors"
                aria-label="Close details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
              {/* Earnings */}
              <div>
                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest block border-b border-border pb-1 mb-2">Earnings</span>
                <div className="space-y-1.5">
                  {activePayslip.earnings.map((earn, i) => (
                    <div key={i} className="flex justify-between items-center text-foreground font-medium">
                      <span>{earn.label}</span>
                      <span>{formatCurrency(earn.amount, activePayslip.currency)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deductions */}
              <div>
                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest block border-b border-border pb-1 mb-2">Deductions</span>
                <div className="space-y-1.5">
                  {activePayslip.deductions.map((ded, i) => (
                    <div key={i} className="flex justify-between items-center text-destructive font-medium">
                      <span>{ded.label}</span>
                      <span>- {formatCurrency(ded.amount, activePayslip.currency)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="bg-muted/40 p-3 rounded-xl space-y-2 border border-border">
                <div className="flex justify-between items-center font-bold text-[10px] text-muted-foreground uppercase">
                  <span>Gross Salary</span>
                  <span>{formatCurrency(activePayslip.grossSalary, activePayslip.currency)}</span>
                </div>
                <div className="flex justify-between items-center font-bold text-foreground border-t border-border/80 pt-2 text-sm">
                  <span>Net Take-home</span>
                  <span className="text-primary">{formatCurrency(activePayslip.netSalary, activePayslip.currency)}</span>
                </div>
              </div>
            </div>

            {/* Modal Action Footer */}
            <div className="p-3 bg-muted/20 border-t border-border flex gap-2">
              <button
                onClick={() => setActivePayslip(null)}
                className="flex-1 py-2 border border-border bg-muted/40 hover:bg-muted/80 rounded-xl font-bold text-xs"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleDownload(activePayslip.month);
                  setActivePayslip(null);
                }}
                className="flex-1 py-2 bg-primary hover:bg-primary/95 text-primary-foreground font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md"
              >
                <Download className="w-3.5 h-3.5" />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
