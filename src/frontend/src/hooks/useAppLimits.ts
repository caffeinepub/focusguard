import { useState, useEffect } from 'react';
import { useSetAppLimit, useCheckAppLimit } from './useQueries';

interface AppLimit {
  appName: string;
  dailyLimit: number;
}

export function useAppLimits() {
  const [limits, setLimits] = useState<AppLimit[]>([]);
  const setLimitMutation = useSetAppLimit();
  const checkLimitMutation = useCheckAppLimit();

  // Load limits from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('appLimits');
    if (stored) {
      setLimits(JSON.parse(stored));
    }
  }, []);

  const setLimit = (appName: string, dailyLimit: number) => {
    const newLimits = [...limits.filter((l) => l.appName !== appName), { appName, dailyLimit }];
    setLimits(newLimits);
    localStorage.setItem('appLimits', JSON.stringify(newLimits));
    setLimitMutation.mutate({ appName, dailyLimit: BigInt(dailyLimit) });
  };

  const checkLimit = (appName: string): boolean => {
    // For UI purposes, we'll check locally stored limits
    // In a real implementation, this would query the backend
    const limit = limits.find((l) => l.appName === appName);
    if (!limit) return false;
    
    // Mock: randomly return exceeded status for demo
    return Math.random() > 0.7;
  };

  return {
    limits,
    setLimit,
    checkLimit,
  };
}
