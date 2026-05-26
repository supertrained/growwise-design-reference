
import React, { createContext, useContext, ReactNode, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

interface AccessibilityContextType {
  accessibilityMode: boolean;
  setAccessibilityMode: (mode: boolean) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

interface AccessibilityProviderProps {
  children: ReactNode;
}

export const AccessibilityProvider: React.FC<AccessibilityProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [accessibilityMode, setAccessibilityModeState] = useState(false);

  // Update accessibility mode when user data changes
  useEffect(() => {
    if (user?.accessibility_mode !== undefined) {
      setAccessibilityModeState(user.accessibility_mode);
    }
  }, [user?.accessibility_mode]);

  const setAccessibilityMode = (mode: boolean) => {
    setAccessibilityModeState(mode);
  };

  return (
    <AccessibilityContext.Provider value={{ accessibilityMode, setAccessibilityMode }}>
      <div className={accessibilityMode ? 'accessibility-mode' : ''}>
        {children}
      </div>
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
