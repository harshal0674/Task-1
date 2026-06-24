'use client';

import React, { useState } from 'react';
import { useRole } from '../../../context/RoleContext';
import { mockExpenseReports, ExpenseReport, ExpenseItem } from '../../../lib/mock-data/expenses';
import { FileText, Plus, Check, X, ShieldAlert, Sparkles, Receipt, RefreshCw } from 'lucide-react';

export default function ExpensesPage() {
  const { role } = useRole();
  const [reports, setReports] = useState<ExpenseReport[]>(mockExpenseReports);
  
  // Submit Form States
  const [reportTitle, setReportTitle] = useState('');
  const [itemCategory, setItemCategory] = useState<ExpenseItem['category']>('Software');
  const [itemAmount, setItemAmount] = useState('');
  const [itemDate, setItemDate] = useState('');
  const [receiptName, setReceiptName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Approval comments state
  const [comments, setComments] = useState<Record<string, string>>({});

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleReceiptChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setReceiptName(e.target.files[0].name);
    }
  };

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTitle || !itemAmount || !itemDate) return;

    setIsSubmitting(true);
    triggerToast(`Submitting expense report: ${reportTitle}...`);

    setTimeout(() => {
      setIsSubmitting(false);
      triggerToast("Expense report submitted! HR review pending.");

      const amt = parseFloat(itemAmount) || 0;
      const newItem: ExpenseItem = {
        id: `exi-${Date.now()}`,
        category: itemCategory,
        amount: amt,
        date: itemDate,
        receiptName: receiptName || 'uploaded_receipt.png'
      };

      const newReport: ExpenseReport = {
        id: `exp-${Date.now()}`,
        employeeId: 'emp-1',
        employeeName: 'Priya Sharma',
        title: reportTitle,
        totalAmount: amt,
        currency: 'INR',
        submittedDate: new Date().toISOString().split('T')[0],
        status: 'Submitted',
        items: [newItem]
      };

      setReports(prev => [newReport, ...prev]);

      // Reset form
      setReportTitle('');
      setItemAmount('');
      setItemDate('');
      setReceiptName('');
    }, 1200);
  };

  const handleApprove = (id: string) => {
    const comment = comments[id] || 'Approved';
    setReports(prev => prev.map(rep => {
      if (rep.id === id) {
        return { 
          ...rep, 
          status: 'Approved', 
          payoutDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          managerComment: comment
        };
      }
      return rep;
    }));
    triggerToast("Expense report approved for payout.");
  };

  const handleReject = (id: string) => {
    const comment = comments[id] || 'Rejected';
    setReports(prev => prev.map(rep => {
      if (rep.id === id) {
        return { ...rep, status: 'Rejected', managerComment: comment };
      }
      return rep;
    }));
    triggerToast("Expense report rejected.");
  };

  const formatCurrency = (amt: number, curr: string) => {
    return new Intl.NumberFormat(curr === 'INR' ? 'en-IN' : 'en-US', {
      style: 'currency',
      currency: curr,
      maximumFractionDigits: 0
    }).format(amt);
  };

  const isSupervisor = ['manager', 'hr', 'admin'].includes(role);

  // Compute stats for current employee (Priya Sharma - emp-1)
  const personalReports = reports.filter(r => r.employeeId === 'emp-1');
  const totalReimbursed = personalReports.filter(r => r.status === 'Paid').reduce((acc, curr) => acc + curr.totalAmount, 0);
  const pendingReimbursed = personalReports.filter(r => ['Submitted', 'Approved'].includes(r.status)).reduce((acc, curr) => acc + curr.totalAmount, 0);

  return (
    <div className="space-y-4 animate-fade-in relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 w-[340px] bg-foreground text-background text-xs py-2 px-3 rounded-xl shadow-xl z-50 flex items-center gap-2 border border-border animate-slide-in">
          <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          <span className="flex-1 font-semibold">{toastMessage}</span>
        </div>
      )}

      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Reimbursements</h2>
        <span className="text-[10px] text-muted-foreground font-semibold">Expense Tracker</span>
      </div>

      {/* Reimbursement Stats summary */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="bg-background border border-border rounded-xl p-3 shadow-soft">
          <div className="text-[9px] text-muted-foreground font-bold uppercase tracking-wider">Paid this year</div>
          <div className="text-base font-black text-foreground mt-1.5">{formatCurrency(totalReimbursed, 'INR')}</div>
          <div className="text-[8px] text-muted-foreground mt-0.5">Direct deposit completed</div>
        </div>
        <div className="bg-background border border-border rounded-xl p-3 shadow-soft">
          <div className="text-[9px] text-muted-foreground font-bold uppercase tracking-wider">Pending Claims</div>
          <div className="text-base font-black text-primary mt-1.5">{formatCurrency(pendingReimbursed, 'INR')}</div>
          <div className="text-[8px] text-muted-foreground mt-0.5">Expected in next cycle</div>
        </div>
      </div>

      {/* Submit Expense Form */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5 flex items-center gap-1.5">
          <Plus className="w-3.5 h-3.5 text-primary" />
          Log Reimbursement
        </h3>

        <form onSubmit={handleSubmitReport} className="space-y-3 text-xs">
          <div className="space-y-1">
            <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Report Title</label>
            <input
              type="text"
              required
              value={reportTitle}
              onChange={(e) => setReportTitle(e.target.value)}
              placeholder="e.g. Flight to Delhi - Client Demo"
              className="w-full p-2 border border-border rounded-xl bg-muted/40 font-medium focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Category</label>
              <select
                value={itemCategory}
                onChange={(e) => setItemCategory(e.target.value as ExpenseItem['category'])}
                className="w-full p-2 border border-border rounded-xl bg-muted/40 font-medium focus:outline-none"
              >
                <option value="Travel">Travel</option>
                <option value="Meals">Meals</option>
                <option value="Software">Software</option>
                <option value="Office Supplies">Office Supplies</option>
                <option value="Others">Others</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Amount (INR)</label>
              <input
                type="number"
                required
                value={itemAmount}
                onChange={(e) => setItemAmount(e.target.value)}
                placeholder="0.00"
                className="w-full p-2 border border-border rounded-xl bg-muted/40 font-medium focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Expense Date</label>
              <input
                type="date"
                required
                value={itemDate}
                onChange={(e) => setItemDate(e.target.value)}
                className="w-full p-2 border border-border rounded-xl bg-muted/40 font-medium focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Receipt Upload</label>
              <div className="relative">
                <input
                  type="file"
                  id="receipt-file"
                  onChange={handleReceiptChange}
                  className="hidden"
                />
                <label
                  htmlFor="receipt-file"
                  className="w-full p-2 border border-dashed border-border rounded-xl bg-muted/20 hover:bg-muted/40 font-medium flex items-center justify-center gap-1 cursor-pointer text-[10px] text-muted-foreground truncate"
                >
                  <Receipt className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="truncate">{receiptName || 'Choose Receipt...'}</span>
                </label>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2 bg-primary hover:bg-primary/95 text-primary-foreground font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                Submitting...
              </>
            ) : (
              'Submit Expense Report'
            )}
          </button>
        </form>
      </div>

      {/* Expense Approval Queue (Supervisor, HR, Admin) */}
      {isSupervisor && (
        <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
          <div className="flex justify-between items-center border-b border-border pb-1.5">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 text-secondary" />
              Reimbursement Approvals
            </h3>
            <span className="text-[8px] bg-secondary/10 text-secondary border border-secondary/20 font-bold px-1.5 py-0.5 rounded-full">
              Manager Panel
            </span>
          </div>

          <div className="space-y-3 divide-y divide-border">
            {reports.filter(r => r.status === 'Submitted' && r.employeeId !== 'emp-1').length === 0 ? (
              <div className="text-center py-4 text-[10px] text-muted-foreground">
                No expense approvals pending review.
              </div>
            ) : (
              reports
                .filter(r => r.status === 'Submitted' && r.employeeId !== 'emp-1')
                .map((rep) => (
                  <div key={rep.id} className="pt-3 first:pt-0 space-y-2">
                    <div className="flex justify-between items-start text-xs">
                      <div>
                        <div className="font-bold text-foreground">{rep.employeeName}</div>
                        <div className="text-[9px] text-muted-foreground">
                          {rep.title} • {formatCurrency(rep.totalAmount, rep.currency)}
                        </div>
                        <span className="text-[8px] text-muted-foreground">Submitted: {rep.submittedDate}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Add optional comment..."
                        value={comments[rep.id] || ''}
                        onChange={(e) => setComments(prev => ({ ...prev, [rep.id]: e.target.value }))}
                        className="flex-1 px-2.5 py-1 border border-border bg-muted/40 rounded-lg text-[10px] focus:outline-none"
                      />
                      <button
                        onClick={() => handleApprove(rep.id)}
                        className="p-1.5 bg-success hover:bg-success/95 text-white rounded-lg"
                        aria-label="Approve Claim"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleReject(rep.id)}
                        className="p-1.5 bg-destructive hover:bg-destructive/95 text-white rounded-lg"
                        aria-label="Reject Claim"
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

      {/* Expense History List */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5">Claim Log</h3>
        
        <div className="divide-y divide-border">
          {personalReports.map((rep) => (
            <div key={rep.id} className="py-2.5 flex justify-between items-start text-xs">
              <div>
                <div className="font-bold text-foreground">{rep.title}</div>
                <div className="text-[9px] text-muted-foreground mt-0.5">
                  Total: {formatCurrency(rep.totalAmount, rep.currency)} • {rep.submittedDate}
                </div>
                {rep.payoutDate && (
                  <div className="text-[8px] text-success font-semibold mt-0.5">
                    Expected payout: {rep.payoutDate}
                  </div>
                )}
                {rep.managerComment && (
                  <div className="text-[8px] text-muted-foreground italic mt-0.5 bg-muted/30 px-1.5 py-0.5 rounded-md border border-border/50">
                    Comment: {rep.managerComment}
                  </div>
                )}
              </div>

              <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                rep.status === 'Paid' 
                  ? 'bg-success/15 text-success border border-success/20' 
                  : rep.status === 'Approved' || rep.status === 'Submitted'
                    ? 'bg-warning/15 text-warning border border-warning/20'
                    : 'bg-destructive/15 text-destructive border border-destructive/20'
              }`}>
                {rep.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
