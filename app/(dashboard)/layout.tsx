'use client';

import React from 'react';
import { RoleProvider } from '../../context/RoleContext';
import { RoleSwitcher } from '../../components/layout/RoleSwitcher';
import { BottomNav } from '../../components/layout/BottomNav';
import { CopilotFAB } from '../../components/layout/CopilotFAB';
import { Bell, Sparkles } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleProvider>
      <div className="min-h-screen bg-muted/40 flex items-center justify-center p-0 sm:p-4">
        {/* Core Mobile Viewport Container */}
        <div className="relative w-full max-w-[390px] min-h-screen sm:min-h-[844px] sm:max-h-[844px] bg-background border border-border shadow-2xl flex flex-col overflow-hidden sm:rounded-3xl">
          {/* Header */}
          <header className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-border z-30 px-4 h-14 flex items-center justify-between shadow-soft">
            <div className="flex items-center gap-1.5">
              <div className="w-7 h-7 bg-primary flex items-center justify-center rounded-xl text-primary-foreground font-extrabold text-sm shadow-md">
                W
              </div>
              <div>
                <h1 className="text-xs font-black tracking-tight leading-none text-foreground flex items-center gap-1">
                  WorkFlow
                  <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                </h1>
                <span className="text-[8px] text-muted-foreground font-medium uppercase tracking-wider">Global HRMS</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button 
                className="p-1.5 rounded-full hover:bg-muted text-muted-foreground transition-colors focus:outline-none"
                aria-label="View Notifications"
              >
                <Bell className="w-4 h-4" />
              </button>
              <RoleSwitcher />
            </div>
          </header>

          {/* Main Scrollable Dashboard Content */}
          <main className="flex-1 overflow-y-auto px-4 py-4 pb-24 scrollbar-thin">
            {children}
          </main>

          {/* Navigation Bar & FAB */}
          <BottomNav />
          <CopilotFAB />
        </div>
      </div>
    </RoleProvider>
  );
}
