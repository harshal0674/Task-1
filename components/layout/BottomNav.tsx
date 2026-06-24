'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRole, Role } from '../../context/RoleContext';
import { 
  Home, 
  Clock, 
  TrendingUp, 
  GraduationCap, 
  Award, 
  Users, 
  CalendarDays, 
  Briefcase, 
  BarChart3, 
  Megaphone 
} from 'lucide-react';

interface TabItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

export const BottomNav: React.FC = () => {
  const { role } = useRole();
  const pathname = usePathname();

  const allTabs: Record<string, TabItem> = {
    home: { label: 'Home', href: '/', icon: <Home className="w-5 h-5" /> },
    attendance: { label: 'Clock', href: '/attendance', icon: <Clock className="w-5 h-5" /> },
    performance: { label: 'Goals', href: '/performance', icon: <TrendingUp className="w-5 h-5" /> },
    training: { label: 'Learn', href: '/training', icon: <GraduationCap className="w-5 h-5" /> },
    contributions: { label: 'Contrib', href: '/contributions', icon: <Award className="w-5 h-5" /> },
    team: { label: 'Team', href: '/team', icon: <Users className="w-5 h-5" /> },
    leave: { label: 'Leave', href: '/leave', icon: <CalendarDays className="w-5 h-5" /> },
    recruitment: { label: 'Jobs', href: '/recruitment', icon: <Briefcase className="w-5 h-5" /> },
    analytics: { label: 'Stats', href: '/analytics', icon: <BarChart3 className="w-5 h-5" /> },
    announcements: { label: 'Alerts', href: '/announcements', icon: <Megaphone className="w-5 h-5" /> },
  };

  const roleTabsMap: Record<Role, string[]> = {
    employee: ['home', 'attendance', 'performance', 'training', 'contributions'],
    manager: ['home', 'team', 'leave', 'performance', 'training'],
    hr: ['home', 'recruitment', 'analytics', 'training', 'announcements'],
    admin: ['home', 'analytics', 'team', 'training', 'announcements'],
  };

  const currentTabs = (roleTabsMap[role] || roleTabsMap['employee']).map(key => allTabs[key]);

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] h-16 bg-background/90 backdrop-blur-md border-t border-border z-40 flex items-center justify-around px-2 shadow-lg">
      {currentTabs.map((tab) => {
        const isActive = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-[10px] font-medium transition-colors duration-200 ${
              isActive 
                ? 'text-primary' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <div className={`p-1 rounded-lg transition-transform duration-200 ${isActive ? 'scale-110 bg-primary/10 text-primary' : ''}`}>
              {tab.icon}
            </div>
            <span className="mt-0.5 tracking-tight font-medium">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
