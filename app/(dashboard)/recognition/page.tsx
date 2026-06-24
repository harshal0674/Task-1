'use client';

import React, { useState } from 'react';
import { mockEmployees } from '../../../lib/mock-data/employees';
import { mockRecognitions, mockCategories, mockCertificates, Recognition, KudosCategory } from '../../../lib/mock-data/recognition';
import { Award, Plus, Heart, MessageSquare, Sparkles, Send, Share2 } from 'lucide-react';

export default function RecognitionPage() {
  const [feed, setFeed] = useState<Recognition[]>(mockRecognitions);
  const [certs] = useState(mockCertificates);

  // Form states
  const [recipientId, setRecipientId] = useState(mockEmployees[1].id); // default to Arjun Mehta
  const [category, setCategory] = useState<KudosCategory>('excellence');
  const [message, setMessage] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleSendKudos = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSubmitting(true);
    triggerToast("Broadcasting kudos recognition...");

    setTimeout(() => {
      setIsSubmitting(false);
      triggerToast("Kudos sent successfully! Post updated in feed.");

      const recipient = mockEmployees.find(e => e.id === recipientId)!;
      const newKudos: Recognition = {
        id: `rec-${Date.now()}`,
        senderId: 'emp-1',
        senderName: 'Priya Sharma',
        senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
        recipientId: recipient.id,
        recipientName: recipient.name,
        recipientAvatar: recipient.avatarUrl,
        category,
        message,
        isPublic,
        likes: 0,
        commentsCount: 0,
        date: new Date().toISOString().split('T')[0],
        likedBy: []
      };

      setFeed(prev => [newKudos, ...prev]);

      // Reset
      setMessage('');
    }, 1200);
  };

  const handleLike = (kudosId: string) => {
    setFeed(prev => prev.map(item => {
      if (item.id === kudosId) {
        const isLiked = item.likedBy.includes('emp-1');
        const updatedLikedBy = isLiked 
          ? item.likedBy.filter(id => id !== 'emp-1')
          : [...item.likedBy, 'emp-1'];
        return {
          ...item,
          likes: isLiked ? item.likes - 1 : item.likes + 1,
          likedBy: updatedLikedBy
        };
      }
      return item;
    }));
  };

  return (
    <div className="space-y-4 animate-fade-in relative">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 w-[340px] bg-gradient-to-r from-primary to-secondary text-white text-xs py-2 px-3 rounded-xl shadow-xl z-50 flex items-center gap-2 border border-white/20 animate-slide-in">
          <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
          <span className="flex-1 font-semibold">{toastMessage}</span>
        </div>
      )}

      <div className="flex items-center justify-between border-b border-border pb-1.5">
        <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Recognition & Kudos</h2>
        <span className="text-[10px] text-muted-foreground font-semibold">Social Roster</span>
      </div>

      {/* Kudos Composer Form */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5 flex items-center gap-1.5">
          <Send className="w-3.5 h-3.5 text-primary" />
          Recognize a Peer
        </h3>

        <form onSubmit={handleSendKudos} className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Select Peer</label>
              <select
                value={recipientId}
                onChange={(e) => setRecipientId(e.target.value)}
                className="w-full p-2 border border-border rounded-xl bg-muted/40 font-semibold focus:outline-none"
              >
                {mockEmployees.filter(e => e.id !== 'emp-1').map(emp => (
                  <option key={emp.id} value={emp.id}>{emp.name} ({emp.department})</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Visibility</label>
              <select
                value={isPublic ? 'Public' : 'Private'}
                onChange={(e) => setIsPublic(e.target.value === 'Public')}
                className="w-full p-2 border border-border rounded-xl bg-muted/40 font-semibold focus:outline-none"
              >
                <option value="Public">Public Feed</option>
                <option value="Private">Private Message</option>
              </select>
            </div>
          </div>

          {/* Category Chips Selection */}
          <div className="space-y-1">
            <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground block mb-1">Select Core Value</label>
            <div className="flex flex-wrap gap-1.5">
              {mockCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-3 py-1 rounded-full text-[9px] font-bold border transition-all ${
                    category === cat.id
                      ? `${cat.color} text-white border-transparent scale-105`
                      : 'bg-muted/30 border-border text-muted-foreground hover:bg-muted/60'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Praise Message</label>
            <textarea
              required
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell them why they are awesome today..."
              className="w-full p-2 border border-border rounded-xl bg-muted/40 font-semibold focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !message.trim()}
            className="w-full py-2 bg-primary hover:bg-primary/95 text-primary-foreground font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md"
          >
            {isSubmitting ? 'Posting...' : 'Post Recognition'}
          </button>
        </form>
      </div>

      {/* Certificates section */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5">Earned Badges</h3>
        <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-thin">
          {certs.filter(c => c.category !== 'training').map((cert) => (
            <div key={cert.id} className="flex-shrink-0 w-44 bg-muted/15 border border-border p-3 rounded-2xl space-y-2">
              <Award className="w-6 h-6 text-primary" />
              <div>
                <div className="text-[10px] font-bold text-foreground leading-tight">{cert.title}</div>
                <div className="text-[8px] text-muted-foreground leading-none mt-1">Issued: {cert.issueDate}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recognition Feed */}
      <div className="space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">Live Feed</h3>
        
        {feed.map((kudos) => {
          const catObj = mockCategories.find(c => c.id === kudos.category)!;
          const isLikedByMe = kudos.likedBy.includes('emp-1');
          return (
            <div key={kudos.id} className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3 animate-slide-in">
              {/* Feed Card Header */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <img
                    src={kudos.senderAvatar}
                    alt={kudos.senderName}
                    className="w-7 h-7 rounded-full object-cover border border-border shadow-sm"
                  />
                  <div>
                    <span className="font-bold text-foreground">{kudos.senderName}</span>
                    <span className="text-[8px] text-muted-foreground block leading-none">recognised</span>
                  </div>
                  <span className="text-[8px] text-muted-foreground">→</span>
                  <img
                    src={kudos.recipientAvatar}
                    alt={kudos.recipientName}
                    className="w-7 h-7 rounded-full object-cover border border-border shadow-sm"
                  />
                  <div>
                    <span className="font-bold text-foreground">{kudos.recipientName}</span>
                  </div>
                </div>
              </div>

              {/* Message content */}
              <div className="space-y-2">
                <span className={`px-2.5 py-0.5 rounded-full text-[8px] font-bold text-white uppercase ${catObj.color}`}>
                  {catObj.label}
                </span>
                <p className="text-[10px] text-muted-foreground leading-relaxed">"{kudos.message}"</p>
              </div>

              {/* Interaction Bar */}
              <div className="flex items-center justify-between border-t border-border pt-2 text-[10px] text-muted-foreground font-semibold">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleLike(kudos.id)}
                    className={`flex items-center gap-1.5 transition-transform duration-150 hover:scale-105 focus:outline-none ${
                      isLikedByMe ? 'text-destructive' : 'text-muted-foreground'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isLikedByMe ? 'fill-destructive text-destructive' : ''}`} />
                    <span>{kudos.likes} Likes</span>
                  </button>
                  <div className="flex items-center gap-1">
                    <MessageSquare className="w-4 h-4" />
                    <span>{kudos.commentsCount} Comments</span>
                  </div>
                </div>
                <span className="text-[9px] font-normal">{kudos.date}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
