'use client';

import React, { useState } from 'react';
import { useRole } from '../../../context/RoleContext';
import { mockAnnouncements, Announcement } from '../../../lib/mock-data/announcements';
import { Volume2, Plus, Check, ShieldAlert, Sparkles, Megaphone, Eye, Heart, RefreshCw } from 'lucide-react';

export default function AnnouncementsPage() {
  const { role } = useRole();
  const [announcements, setAnnouncements] = useState<Announcement[]>(mockAnnouncements);
  
  // Create Form States
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Announcement['category']>('Policy');
  const [priority, setPriority] = useState<Announcement['priority']>('Medium');
  const [content, setContent] = useState('');
  const [scope, setScope] = useState<Announcement['scope']>('Global');
  const [targetDetail, setTargetDetail] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    setIsSubmitting(true);
    triggerToast("Publishing HR broadcast bulletin...");

    setTimeout(() => {
      setIsSubmitting(false);
      triggerToast("Announcement published successfully!");

      const newAnn: Announcement = {
        id: `ann-${Date.now()}`,
        title,
        category,
        priority,
        content,
        publishedDate: new Date().toISOString().split('T')[0],
        scope,
        targetDetail: targetDetail || undefined,
        viewsCount: 1,
        likesCount: 0,
        acknowledgments: [],
        requiresAcknowledgment: category === 'Policy' || priority === 'High',
        attachmentName: attachmentName || undefined
      };

      setAnnouncements(prev => [newAnn, ...prev]);

      // Reset
      setTitle('');
      setContent('');
      setTargetDetail('');
      setAttachmentName('');
    }, 1200);
  };

  const handleAcknowledge = (annId: string) => {
    setAnnouncements(prev => prev.map(ann => {
      if (ann.id === annId) {
        if (ann.acknowledgments.includes('emp-1')) return ann;
        return {
          ...ann,
          acknowledgments: [...ann.acknowledgments, 'emp-1']
        };
      }
      return ann;
    }));
    triggerToast("Receipt acknowledged. Thank you!");
  };

  const handleLike = (annId: string) => {
    setAnnouncements(prev => prev.map(ann => {
      if (ann.id === annId) {
        return { ...ann, likesCount: ann.likesCount + 1 };
      }
      return ann;
    }));
  };

  const handleAttachmentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachmentName(e.target.files[0].name);
    }
  };

  const isHRAdmin = ['hr', 'admin'].includes(role);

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
        <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Announcements</h2>
        <span className="text-[10px] text-muted-foreground font-semibold">HR Bulletins</span>
      </div>

      {/* Create Announcement Form (Gated for HR/Admin) */}
      {isHRAdmin && (
        <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
          <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5 flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5 text-primary" />
            Publish New Broadcast
          </h3>

          <form onSubmit={handleCreateAnnouncement} className="space-y-3 text-xs">
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Bulletin Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Health Insurance Renewals Q3"
                className="w-full p-2 border border-border rounded-xl bg-muted/40 font-semibold focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Announcement['category'])}
                  className="w-full p-2 border border-border rounded-xl bg-muted/40 font-semibold focus:outline-none"
                >
                  <option value="Policy">Policy update</option>
                  <option value="Culture">Culture Event</option>
                  <option value="System">System maintenance</option>
                  <option value="Event">Town Hall</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as Announcement['priority'])}
                  className="w-full p-2 border border-border rounded-xl bg-muted/40 font-semibold focus:outline-none"
                >
                  <option value="High">High (Immediate)</option>
                  <option value="Medium">Medium (General)</option>
                  <option value="Low">Low (Informational)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Scope</label>
                <select
                  value={scope}
                  onChange={(e) => setScope(e.target.value as Announcement['scope'])}
                  className="w-full p-2 border border-border rounded-xl bg-muted/40 font-semibold focus:outline-none"
                >
                  <option value="Global">Global</option>
                  <option value="Department">Department Specific</option>
                  <option value="Location">Location Specific</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Attachment</label>
                <div className="relative">
                  <input
                    type="file"
                    id="announce-file"
                    onChange={handleAttachmentChange}
                    className="hidden"
                  />
                  <label
                    htmlFor="announce-file"
                    className="w-full p-2 border border-dashed border-border rounded-xl bg-muted/20 hover:bg-muted/40 font-medium flex items-center justify-center gap-1 cursor-pointer text-[10px] text-muted-foreground truncate"
                  >
                    <span className="truncate">{attachmentName || 'Attach File...'}</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Scope Targeting Details</label>
              <input
                type="text"
                value={targetDetail}
                onChange={(e) => setTargetDetail(e.target.value)}
                placeholder="e.g. Engineering or India (Optional)"
                className="w-full p-2 border border-border rounded-xl bg-muted/40 font-semibold focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Bulletin details</label>
              <textarea
                required
                rows={2}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write announcement description..."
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
                  Publishing bulletin...
                </>
              ) : (
                'Publish Broadcast'
              )}
            </button>
          </form>
        </div>
      )}

      {/* Announcement Feed */}
      <div className="space-y-3">
        {announcements.map((ann) => {
          const hasAcknowledged = ann.acknowledgments.includes('emp-1');
          return (
            <div key={ann.id} className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3 animate-slide-in">
              <div className="flex justify-between items-start text-xs">
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3 className="font-bold text-foreground leading-tight">{ann.title}</h3>
                    <span className={`text-[7px] font-bold px-1.5 py-0.5 rounded-full uppercase leading-none ${
                      ann.priority === 'High' 
                        ? 'bg-destructive/10 text-destructive border border-destructive/20' 
                        : ann.priority === 'Medium'
                          ? 'bg-warning/10 text-warning border border-warning/20'
                          : 'bg-primary/10 text-primary border border-primary/20'
                    }`}>
                      {ann.priority}
                    </span>
                  </div>
                  <span className="text-[8px] text-muted-foreground font-bold uppercase tracking-wider mt-1.5 block">
                    {ann.category} Update • Scope: {ann.scope} {ann.targetDetail ? `(${ann.targetDetail})` : ''}
                  </span>
                </div>
              </div>

              <p className="text-[10px] text-muted-foreground leading-relaxed">{ann.content}</p>

              {ann.attachmentName && (
                <div className="bg-muted/40 border border-border/80 px-2.5 py-1.5 rounded-xl text-[9px] font-bold text-primary flex items-center gap-1 w-fit">
                  <Eye className="w-3 h-3 text-muted-foreground" />
                  <span>File: {ann.attachmentName}</span>
                </div>
              )}

              {/* Interaction Panel */}
              <div className="flex items-center justify-between border-t border-border pt-2.5 text-[9px] text-muted-foreground font-semibold">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleLike(ann.id)}
                    className="flex items-center gap-1 hover:text-foreground focus:outline-none"
                  >
                    <Heart className="w-3.5 h-3.5 hover:scale-105" />
                    <span>{ann.likesCount} Likes</span>
                  </button>
                  <span className="flex items-center gap-0.5">
                    <Eye className="w-3.5 h-3.5" />
                    <span>{ann.viewsCount} Views</span>
                  </span>
                </div>

                {ann.requiresAcknowledgment && !hasAcknowledged ? (
                  <button
                    onClick={() => handleAcknowledge(ann.id)}
                    className="px-2.5 py-1 bg-destructive hover:bg-destructive/95 text-white font-bold rounded-lg text-[9px] flex items-center gap-1 shadow-sm transition-all"
                  >
                    <Megaphone className="w-3 h-3 animate-bounce" />
                    Acknowledge
                  </button>
                ) : ann.requiresAcknowledgment && hasAcknowledged ? (
                  <span className="text-success font-extrabold flex items-center gap-0.5 bg-success/10 px-2 py-0.5 rounded-full border border-success/20">
                    <Check className="w-3 h-3" />
                    Receipt Acknowledged
                  </span>
                ) : (
                  <span className="text-[9px] font-normal">{ann.publishedDate}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
