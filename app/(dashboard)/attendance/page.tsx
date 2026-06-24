'use client';

import React, { useState, useEffect } from 'react';
import { useRole } from '../../../context/RoleContext';
import { mockShifts, mockAttendanceRecords, AttendanceRecord } from '../../../lib/mock-data/attendance';
import { Clock, MapPin, ShieldCheck, UserCheck, AlertTriangle, Monitor, Sparkles } from 'lucide-react';

export default function AttendancePage() {
  const { role } = useRole();
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState<string | null>(null);
  const [clockOutTime, setClockOutTime] = useState<string | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<'Selfie' | 'Geo' | 'IP' | 'Biometric' | 'Manual'>('Geo');
  const [showClockModal, setShowClockModal] = useState(false);
  const [records, setRecords] = useState<AttendanceRecord[]>(mockAttendanceRecords);

  // Time ticker
  const [currentTime, setCurrentTime] = useState('');
  useEffect(() => {
    setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleClockIn = () => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setClockInTime(timeStr);
    setIsClockedIn(true);
    setShowClockModal(false);

    // Add record to state
    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      employeeId: 'emp-1',
      employeeName: 'Priya Sharma',
      date: new Date().toISOString().split('T')[0],
      clockInTime: timeStr,
      status: 'Present',
      locationVerified: true,
      ipValidated: true,
      verificationMethod: selectedMethod,
      productiveHours: 0,
      breakHours: 0,
      overtimeHours: 0
    };
    setRecords(prev => [newRecord, ...prev]);
  };

  const handleClockOut = () => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setClockOutTime(timeStr);
    setIsClockedIn(false);

    // Update first record in state (which is Priya's current one)
    setRecords(prev => {
      const copy = [...prev];
      const todayRecord = copy.find(r => r.employeeId === 'emp-1' && r.date === new Date().toISOString().split('T')[0]);
      if (todayRecord) {
        todayRecord.clockOutTime = timeStr;
        todayRecord.productiveHours = 8.5; // mocked value
        todayRecord.breakHours = 0.5;
        todayRecord.overtimeHours = 0.5;
      }
      return copy;
    });
  };

  const isManagement = ['manager', 'hr', 'admin'].includes(role);

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Attendance</h2>
        <span className="text-[10px] text-muted-foreground font-semibold">{new Date().toDateString()}</span>
      </div>

      {/* Clocking Station */}
      <div className="bg-background border border-border rounded-2xl p-5 shadow-soft text-center space-y-4">
        <div>
          <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none">Current Time</div>
          <div className="text-2xl font-black text-foreground tabular-nums mt-1">{currentTime || '--:--:--'}</div>
        </div>

        <div className="flex flex-col gap-2">
          {!isClockedIn && !clockOutTime ? (
            <button
              onClick={() => setShowClockModal(true)}
              className="w-full py-2.5 bg-primary text-primary-foreground font-bold rounded-xl text-xs shadow-md hover:bg-primary/95 hover:scale-[1.01] transition-all"
            >
              Clock In
            </button>
          ) : isClockedIn ? (
            <button
              onClick={handleClockOut}
              className="w-full py-2.5 bg-destructive text-destructive-foreground font-bold rounded-xl text-xs shadow-md hover:bg-destructive/95 hover:scale-[1.01] transition-all"
            >
              Clock Out
            </button>
          ) : (
            <div className="py-2 bg-muted text-muted-foreground text-xs font-semibold rounded-xl border border-border">
              Completed Shift for Today ✓
            </div>
          )}
        </div>

        {/* Checkin Status Badges */}
        {clockInTime && (
          <div className="border-t border-border pt-3.5 flex justify-center gap-3">
            <span className="flex items-center gap-1 text-[9px] font-bold bg-success/10 text-success px-2 py-0.5 rounded-full border border-success/20">
              <ShieldCheck className="w-3 h-3" />
              Location Verified ✓
            </span>
            <span className="flex items-center gap-1 text-[9px] font-bold bg-success/10 text-success px-2 py-0.5 rounded-full border border-success/20">
              <Monitor className="w-3 h-3" />
              IP Validated ✓
            </span>
          </div>
        )}
      </div>

      {/* Daily breakdown if completed */}
      {clockOutTime && (
        <div className="bg-muted/40 border border-border rounded-xl p-3.5 text-xs grid grid-cols-3 gap-2 text-center animate-slide-in">
          <div>
            <div className="text-[9px] text-muted-foreground uppercase font-bold">Productive</div>
            <div className="text-foreground font-extrabold mt-0.5">8.5 hrs</div>
          </div>
          <div>
            <div className="text-[9px] text-muted-foreground uppercase font-bold">Break</div>
            <div className="text-foreground font-extrabold mt-0.5">0.5 hrs</div>
          </div>
          <div>
            <div className="text-[9px] text-muted-foreground uppercase font-bold">Overtime</div>
            <div className="text-primary font-extrabold mt-0.5">0.5 hrs</div>
          </div>
        </div>
      )}

      {/* Clock In Method Modal */}
      {showClockModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/60 backdrop-blur-sm p-4">
          <div className="bg-background border border-border w-full max-w-[320px] rounded-2xl p-5 shadow-2xl space-y-4 animate-slide-in">
            <h3 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5 border-b border-border pb-2.5">
              <Sparkles className="w-4 h-4 text-primary" />
              Clock In Verification
            </h3>

            <div className="space-y-2">
              <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Select Method</span>
              {(['Selfie', 'Geo', 'IP', 'Biometric', 'Manual'] as const).map((method) => (
                <button
                  key={method}
                  onClick={() => setSelectedMethod(method)}
                  className={`w-full flex items-center justify-between p-2 rounded-xl border text-xs font-semibold text-left transition-all ${
                    selectedMethod === method
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border bg-muted/20 text-muted-foreground hover:bg-muted/40'
                  }`}
                >
                  <span>{method} Authentication</span>
                  {selectedMethod === method && <div className="w-2 h-2 rounded-full bg-primary" />}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowClockModal(false)}
                className="flex-1 py-1.5 border border-border bg-muted/40 hover:bg-muted/80 text-muted-foreground rounded-lg text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleClockIn}
                className="flex-1 py-1.5 bg-primary hover:bg-primary/95 text-primary-foreground rounded-lg text-xs font-bold shadow-md"
              >
                Authenticate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Shift Calendar & Overtime */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5">Shift Schedule</h3>
        <div className="space-y-2">
          {mockShifts.map((shift, i) => (
            <div key={i} className="flex justify-between items-center text-xs">
              <span className="font-semibold text-foreground">{shift.day}</span>
              <div className="flex items-center gap-1.5">
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${
                  shift.type === 'Regular' ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
                }`}>
                  {shift.shiftName}
                </span>
                <span className="text-[10px] text-muted-foreground">{shift.hours}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team Exceptions List (Only for Management: manager, hr, admin) */}
      {isManagement && (
        <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
          <div className="flex justify-between items-center border-b border-border pb-1.5">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">Team Roster (Exceptions)</h3>
            <span className="text-[9px] bg-destructive/10 text-destructive border border-destructive/20 font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
              <AlertTriangle className="w-2.5 h-2.5" />
              Flagged Cases
            </span>
          </div>

          <div className="divide-y divide-border overflow-hidden">
            {records.filter(r => r.employeeId !== 'emp-1').map((rec) => {
              const hasException = ['Late', 'Absent', 'Half-day'].includes(rec.status);
              return (
                <div key={rec.id} className="py-2 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-foreground">{rec.employeeName}</div>
                    <div className="text-[9px] text-muted-foreground">
                      Method: {rec.verificationMethod || 'None'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {rec.clockInTime && (
                      <span className="text-[10px] text-muted-foreground">{rec.clockInTime}</span>
                    )}
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                      rec.status === 'Present' 
                        ? 'bg-success/15 text-success border border-success/20' 
                        : rec.status === 'Late'
                          ? 'bg-warning/15 text-warning border border-warning/20'
                          : 'bg-destructive/15 text-destructive border border-destructive/20'
                    }`}>
                      {rec.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
