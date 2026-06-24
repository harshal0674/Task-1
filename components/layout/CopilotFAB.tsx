'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useRole } from '../../context/RoleContext';
import { Bot, Send, X, MessageSquare, Sparkles } from 'lucide-react';

interface Message {
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export const CopilotFAB: React.FC = () => {
  const { role } = useRole();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: "I'm your HR Copilot! I can help with attendance, leave, payroll, documents, and more.",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentView = pathname === '/' ? 'Home' : pathname.replace('/', '').charAt(0).toUpperCase() + pathname.replace('/', '').slice(1);
  const isOnboarding = pathname.includes('onboarding');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { sender: 'user', text: userMessage, timestamp: new Date() }]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/copilot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          currentView: currentView,
          userRole: role,
          isOnboarding: isOnboarding
        })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { sender: 'bot', text: data.reply, timestamp: new Date() }]);
    } catch (err) {
      setMessages(prev => [...prev, { sender: 'bot', text: "Sorry, I had trouble processing that request.", timestamp: new Date() }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-20 left-1/2 translate-x-[125px] z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-full shadow-lg hover:scale-105 hover:bg-primary/95 transition-all duration-200 focus:outline-none ring-2 ring-primary/20"
          aria-label="HR Copilot"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Bot className="w-5 h-5 animate-pulse" />}
        </button>
      </div>

      {/* Chat Drawer */}
      {isOpen && (
        <div className="fixed bottom-36 left-1/2 -translate-x-1/2 w-[358px] h-[450px] bg-background border border-border rounded-2xl shadow-xl z-50 flex flex-col overflow-hidden animate-slide-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary p-3.5 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              <div>
                <h3 className="text-xs font-bold flex items-center gap-1.5 leading-none">
                  HR Copilot
                  <Sparkles className="w-3 h-3 text-amber-300" />
                </h3>
                <span className="text-[10px] opacity-90 leading-none">AI HR Assistant</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 px-2 py-0.5 rounded-full text-[9px] font-semibold border border-white/20">
              <span className="uppercase">{role}</span>
              <span className="opacity-50">|</span>
              <span>{currentView}</span>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-muted/30">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs shadow-soft leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-background text-foreground border border-border rounded-bl-none'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className="block text-[8px] opacity-60 text-right mt-1">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[85%] bg-background border border-border rounded-2xl rounded-bl-none px-3.5 py-2.5 shadow-soft">
                  <div className="flex space-x-1 items-center h-3">
                    <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Panel */}
          <form onSubmit={handleSend} className="p-2 border-t border-border flex items-center gap-1.5 bg-background">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask Copilot about policies, leave, tools..."
              className="flex-1 px-3 py-1.5 bg-muted rounded-xl text-xs text-foreground placeholder-muted-foreground border-none focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all duration-150"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="p-1.5 bg-primary hover:bg-primary/95 disabled:bg-muted disabled:text-muted-foreground text-primary-foreground rounded-xl transition-all duration-150 flex items-center justify-center"
              aria-label="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
