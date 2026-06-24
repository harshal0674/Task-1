'use client';

import React, { useState } from 'react';
import { useRole, Role } from '../../context/RoleContext';
import { ChevronDown, User, ShieldAlert, Users, Settings, Check } from 'lucide-react';

export const RoleSwitcher: React.FC = () => {
  const { role, setRole } = useRole();
  const [isOpen, setIsOpen] = useState(false);

  const roles: Array<{ id: Role; label: string; icon: React.ReactNode; desc: string }> = [
    {
      id: 'employee',
      label: 'Employee',
      icon: <User className="w-4 h-4 text-primary" />,
      desc: 'Self-service dashboard'
    },
    {
      id: 'manager',
      label: 'Manager',
      icon: <Users className="w-4 h-4 text-secondary" />,
      desc: 'Team reviews & approvals'
    },
    {
      id: 'hr',
      label: 'HR Specialist',
      icon: <Settings className="w-4 h-4 text-accent" />,
      desc: 'Recruitment & Org policies'
    },
    {
      id: 'admin',
      label: 'System Admin',
      icon: <ShieldAlert className="w-4 h-4 text-destructive" />,
      desc: 'Global control & analytics'
    }
  ];

  const currentRoleObj = roles.find(r => r.id === role) || roles[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 bg-muted hover:bg-muted/80 text-foreground text-xs font-medium rounded-full border border-border transition-all duration-200 shadow-soft focus:outline-none"
        aria-label="Switch Role"
      >
        <span className="flex items-center gap-1.5">
          {currentRoleObj.icon}
          <span>{currentRoleObj.label}</span>
        </span>
        <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-56 bg-background border border-border rounded-xl shadow-xl z-50 py-1.5 animate-slide-in overflow-hidden">
            <div className="px-3 py-1 border-b border-border mb-1">
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Switch Sandbox Role</span>
            </div>
            {roles.map((r) => (
              <button
                key={r.id}
                onClick={() => {
                  setRole(r.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 text-left hover:bg-muted transition-colors duration-150 ${
                  role === r.id ? 'bg-muted/50 font-medium' : ''
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-1 rounded-lg bg-background border border-border">
                    {r.icon}
                  </div>
                  <div>
                    <div className="text-xs text-foreground font-semibold">{r.label}</div>
                    <div className="text-[10px] text-muted-foreground leading-none">{r.desc}</div>
                  </div>
                </div>
                {role === r.id && (
                  <Check className="w-3.5 h-3.5 text-primary" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
