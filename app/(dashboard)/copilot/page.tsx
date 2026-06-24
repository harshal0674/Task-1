'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRole } from '../../../context/RoleContext';
import { Bot, Send, Sparkles, MessageSquare, RefreshCw } from 'lucide-react';

interface Message {
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export default function CopilotPage() {
  const { role } = useRole();
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: "Hello! I'm your HR Copilot. Ask me anything about attendance tracking, leave requests, payroll processing, or company documents.",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { sender: 'user', text: userMsg, timestamp: new Date() }]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/copilot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMsg,
          currentView: 'Copilot Workspace',
          userRole: role,
          isOnboarding: false
        })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { sender: 'bot', text: data.reply, timestamp: new Date() }]);
    } catch (err) {
      setMessages(prev => [...prev, { sender: 'bot', text: "Sorry, I encountered an error. Please try again.", timestamp: new Date() }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[700px] bg-background border border-border rounded-2xl overflow-hidden shadow-soft animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary p-4 text-white flex justify-between items-center shadow-md">
        <div className="flex items-center gap-2">
          <Bot className="w-6 h-6 animate-pulse" />
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 leading-none">
              HR Copilot Workspace
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            </h2>
            <span className="text-[9px] opacity-80 leading-none block mt-1">Dedicated Conversational Assistant</span>
          </div>
        </div>
        <span className="text-[8px] bg-white/10 border border-white/20 font-bold px-2 py-0.5 rounded-full uppercase">
          Role: {role}
        </span>
      </div>

      {/* Messages list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/20">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs shadow-soft leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-primary text-primary-foreground rounded-br-none'
                  : 'bg-background text-foreground border border-border rounded-bl-none'
              }`}
            >
              <p>{msg.text}</p>
              <span className="block text-[8px] opacity-65 text-right mt-1.5 font-semibold">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start animate-pulse">
            <div className="bg-background border border-border rounded-2xl rounded-bl-none px-4 py-2.5 shadow-soft">
              <div className="flex space-x-1 items-center h-3">
                <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={scrollToBottom} />
      </div>

      {/* Input bar */}
      <form onSubmit={handleSend} className="p-3 border-t border-border bg-background flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask me about W-4, clock-in, leave types, etc."
          className="flex-1 px-3.5 py-2 bg-muted rounded-xl text-xs text-foreground placeholder-muted-foreground border-none focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all font-semibold"
        />
        <button
          type="submit"
          disabled={isLoading || !inputValue.trim()}
          className="px-4 bg-primary hover:bg-primary/95 disabled:bg-muted text-primary-foreground font-bold rounded-xl text-xs flex items-center justify-center gap-1 shadow-md transition-all"
        >
          <Send className="w-4 h-4" />
          <span>Send</span>
        </button>
      </form>
    </div>
  );
}
