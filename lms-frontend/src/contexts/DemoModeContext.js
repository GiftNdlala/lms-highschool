import React, { createContext, useContext, useState, useEffect } from 'react';

const DemoModeContext = createContext(null);

export function DemoModeProvider({ children }) {
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [demoCredentials, setDemoCredentials] = useState({
    instructor: { username: 'instructor@demo.com', password: 'demo123' },
    student: { username: 'student@demo.com', password: 'demo123' }
  });

  // Initialize demo mode from localStorage
  useEffect(() => {
    const savedDemoMode = localStorage.getItem('demoMode');
    if (savedDemoMode !== null) {
      setIsDemoMode(JSON.parse(savedDemoMode));
    } else {
      // Default to demo mode for showcase purposes
      setIsDemoMode(true);
      localStorage.setItem('demoMode', 'true');
    }
  }, []);

  const toggleDemoMode = () => {
    const newMode = !isDemoMode;
    setIsDemoMode(newMode);
    localStorage.setItem('demoMode', JSON.stringify(newMode));
  };

  const getDemoCredentials = (role) => {
    return demoCredentials[role] || demoCredentials.student;
  };

  const value = {
    isDemoMode,
    toggleDemoMode,
    demoCredentials,
    getDemoCredentials
  };

  return (
    <DemoModeContext.Provider value={value}>
      {children}
    </DemoModeContext.Provider>
  );
}

export function useDemoMode() {
  const context = useContext(DemoModeContext);
  if (!context) {
    throw new Error('useDemoMode must be used within a DemoModeProvider');
  }
  return context;
}
