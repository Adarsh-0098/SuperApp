
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AnimationContextType {
  isAnimating: boolean;
  startAnimation: () => void;
  stopAnimation: () => void;
}

const AnimationContext = createContext<AnimationContextType | undefined>(undefined);

export const AnimationProvider = ({ children }: { children: ReactNode }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const startAnimation = () => {
    console.log("Starting animation");
    setIsAnimating(true);
  }
  const stopAnimation = () => {
    console.log("Stopping animation");
    setIsAnimating(false);
  }

  return (
    <AnimationContext.Provider value={{ isAnimating, startAnimation, stopAnimation }}>
      {children}
    </AnimationContext.Provider>
  );
};

export const useAnimation = () => {
  const context = useContext(AnimationContext);
  if (context === undefined) {
    throw new Error('useAnimation must be used within an AnimationProvider');
  }
  return context;
};

    