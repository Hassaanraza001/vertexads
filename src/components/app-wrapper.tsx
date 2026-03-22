'use client';

import React, { useState, useEffect } from 'react';
import { LoadingScreen } from '@/components/ui/loading-screen';
import { cn } from '@/lib/utils';

export function AppWrapper({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Artificial delay to show the beautiful splash screen animation
    // and wait for initial client-side hydration.
    const timer = setTimeout(() => {
      setIsExiting(true); // Start fade out
      setTimeout(() => {
        setLoading(false); // Remove from DOM after fade
      }, 800);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading && (
        <div className={cn(
          "fixed inset-0 z-[9999] transition-opacity duration-700 ease-in-out",
          isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
        )}>
          <LoadingScreen />
        </div>
      )}
      <div className={cn(
        "transition-opacity duration-1000",
        isExiting ? "opacity-100" : "opacity-0"
      )}>
        {children}
      </div>
    </>
  );
}
