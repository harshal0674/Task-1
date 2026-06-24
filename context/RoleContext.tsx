'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Role = 'employee' | 'manager' | 'hr' | 'admin';

interface RoleContextType {
  role: Role;
  setRole: (role: Role) => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<Role>('employee');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Read from localStorage on mount
    const savedRole = localStorage.getItem('workflow_role') as Role;
    if (savedRole && ['employee', 'manager', 'hr', 'admin'].includes(savedRole)) {
      setRoleState(savedRole);
    }
    setMounted(true);
  }, []);

  const setRole = (newRole: Role) => {
    setRoleState(newRole);
    localStorage.setItem('workflow_role', newRole);
  };

  // Avoid hydration mismatch by waiting until mounted
  return (
    <RoleContext.Provider value={{ role, setRole }}>
      {mounted ? children : <div className="min-h-screen bg-background flex items-center justify-center text-muted-foreground">Loading environment...</div>}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
};
