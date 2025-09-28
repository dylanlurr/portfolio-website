import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ContactGlowContextType {
  isGlowing: boolean;
  triggerGlow: () => void;
}

const ContactGlowContext = createContext<ContactGlowContextType | undefined>(undefined);

export const useContactGlow = () => {
  const context = useContext(ContactGlowContext);
  if (!context) {
    throw new Error('useContactGlow must be used within a ContactGlowProvider');
  }
  return context;
};

interface ContactGlowProviderProps {
  children: ReactNode;
}

export const ContactGlowProvider: React.FC<ContactGlowProviderProps> = ({ children }) => {
  const [isGlowing, setIsGlowing] = useState(false);

  const triggerGlow = () => {
    setIsGlowing(true);
    setTimeout(() => {
      setIsGlowing(false);
    }, 3000); // Glow for 3 seconds
  };

  return (
    <ContactGlowContext.Provider value={{ isGlowing, triggerGlow }}>
      {children}
    </ContactGlowContext.Provider>
  );
};