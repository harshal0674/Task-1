'use client';

import React, { useState } from 'react';
import { mockTrainingModules, TrainingModule, ContentItem } from '../../../lib/mock-data/training';
import { mockCertificates, EarnedCertificate } from '../../../lib/mock-data/recognition';
import { BookOpen, Award, CheckSquare, ShieldCheck, Sparkles, X, ChevronRight } from 'lucide-react';

export default function TrainingPage() {
  const [modules, setModules] = useState<TrainingModule[]>(mockTrainingModules);
  const [certificates, setCertificates] = useState<EarnedCertificate[]>(mockCertificates);
  const [activeModule, setActiveModule] = useState<TrainingModule | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleToggleLesson = (moduleId: string, lessonId: string) => {
    let completedModuleTitle = '';

    setModules(prev => prev.map(mod => {
      if (mod.id === moduleId) {
        const updatedItems = mod.items.map(item => 
          item.id === lessonId ? { ...item, isCompleted: !item.isCompleted } : item
        );
        const completedCount = updatedItems.filter(item => item.isCompleted).length;
        const progressPercent = Math.round((completedCount / updatedItems.length) * 100);
        const finalStatus = progressPercent === 100 
          ? 'Completed' 
          : progressPercent > 0 
            ? 'In-progress' 
            : 'Not-started';

        if (finalStatus === 'Completed' && mod.status !== 'Completed') {
          completedModuleTitle = mod.title;
        }

        const updatedMod = {
          ...mod,
          items: updatedItems,
          progress: progressPercent,
          status: finalStatus as TrainingModule['status']
        };

        // If the modal is active, update the modal details too
        if (activeModule && activeModule.id === moduleId) {
          setActiveModule(updatedMod);
        }

        return updatedMod;
      }
      return mod;
    }));

    // If course just finished, unlock certificate if eligible
    if (completedModuleTitle) {
      triggerToast(`Congratulations! You have completed: ${completedModuleTitle}`);
      
      const matchedMod = modules.find(m => m.id === moduleId);
      if (matchedMod && matchedMod.hasCertificate) {
        const newCert: EarnedCertificate = {
          id: `cert-${Date.now()}`,
          employeeId: 'emp-1',
          title: `Certification: ${completedModuleTitle}`,
          description: `Successfully completed all training items and checks for ${completedModuleTitle}.`,
          category: 'training',
          issuer: 'WorkFlow Global Learning Academy',
          issueDate: new Date().toISOString().split('T')[0],
          certificateCode: `CERT-TRN-${Math.floor(Math.random() * 90000 + 10000)}`
        };
        setCertificates(prev => [newCert, ...prev]);
        triggerToast(`New achievement certificate unlocked! Check it below.`);
      }
    }
  };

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
        <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Learning & Development</h2>
        <span className="text-[10px] text-muted-foreground font-semibold">Training Academy</span>
      </div>

      {/* Courses List */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5 flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5 text-primary" />
          My Training Modules
        </h3>

        <div className="space-y-3">
          {modules.map((mod) => (
            <div
              key={mod.id}
              onClick={() => setActiveModule(mod)}
              className="border border-border p-3.5 rounded-2xl bg-muted/10 hover:border-primary/40 cursor-pointer transition-all space-y-3"
            >
              <div className="flex justify-between items-start text-xs">
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-bold text-foreground leading-tight">{mod.title}</span>
                    {mod.isMandatory && (
                      <span className="text-[7px] bg-destructive/10 text-destructive border border-destructive/20 font-bold px-1.5 py-0.5 rounded-full uppercase leading-none">
                        Mandatory
                      </span>
                    )}
                  </div>
                  <span className="text-[8px] text-muted-foreground uppercase font-bold mt-1.5 block">
                    {mod.category} • {mod.duration}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>

              {/* Progress Slider Display */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[9px] text-muted-foreground font-bold">
                  <span>Status: {mod.status}</span>
                  <span>{mod.progress}%</span>
                </div>
                <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all ${
                      mod.status === 'Completed' ? 'bg-success' : 'bg-primary'
                    }`} 
                    style={{ width: `${mod.progress}%` }} 
                  />
                </div>
              </div>

              {mod.status === 'Completed' && mod.hasCertificate && (
                <div className="flex items-center gap-1 text-[8px] text-success font-extrabold bg-success/10 border border-success/20 px-2 py-0.5 rounded-full w-fit uppercase leading-none">
                  <ShieldCheck className="w-3 h-3" />
                  Certificate Earned ✓
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Earned Certificates Registry */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5 flex items-center gap-1.5">
          <Award className="w-3.5 h-3.5 text-secondary" />
          Earned Academy Certificates
        </h3>

        <div className="space-y-2.5">
          {certificates.filter(c => c.category === 'training' || c.employeeId === 'emp-1').map((cert) => (
            <div key={cert.id} className="border border-border p-3 rounded-xl bg-muted/5 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-secondary/10 text-secondary border border-secondary/20">
                <Award className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-foreground leading-tight truncate">{cert.title}</div>
                <div className="text-[8px] text-muted-foreground leading-none mt-1">
                  Code: {cert.certificateCode} • Issued: {cert.issueDate}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lesson Details Modal */}
      {activeModule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/60 backdrop-blur-sm p-4">
          <div className="bg-background border border-border w-full max-w-[340px] rounded-2xl shadow-2xl overflow-hidden animate-slide-in flex flex-col max-h-[480px]">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-primary to-secondary p-4 text-white flex items-center justify-between">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider leading-none">
                  Module Syllabus
                </h3>
                <span className="text-[9px] opacity-95 block mt-1.5 truncate max-w-[240px]">{activeModule.title}</span>
              </div>
              <button
                onClick={() => setActiveModule(null)}
                className="p-1 rounded-full hover:bg-white/10 text-white transition-colors"
                aria-label="Close syllabus"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest border-b border-border pb-1">
                Checklist ({activeModule.progress}% Completed)
              </div>
              
              <div className="space-y-2.5">
                {activeModule.items.map((lesson) => (
                  <div
                    key={lesson.id}
                    onClick={() => handleToggleLesson(activeModule.id, lesson.id)}
                    className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer select-none transition-colors ${
                      lesson.isCompleted
                        ? 'border-success/30 bg-success/5 text-foreground'
                        : 'border-border bg-muted/20 hover:bg-muted/40 text-muted-foreground'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <CheckSquare className={`w-4 h-4 ${lesson.isCompleted ? 'text-success' : 'text-muted-foreground/50'}`} />
                      <div className="text-xs">
                        <div className="font-bold leading-tight text-foreground">{lesson.title}</div>
                        <span className="text-[8px] text-muted-foreground mt-0.5 block">{lesson.type} • {lesson.duration}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-3 bg-muted/20 border-t border-border flex">
              <button
                onClick={() => setActiveModule(null)}
                className="flex-1 py-2 bg-primary hover:bg-primary/95 text-primary-foreground font-bold rounded-xl text-xs shadow-md"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
