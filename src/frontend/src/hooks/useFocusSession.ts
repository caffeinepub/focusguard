import { useState, useEffect, useRef } from 'react';
import { useStartFocusSession, useCompleteFocusSession } from './useQueries';
import { SessionType } from '../backend';

interface ActiveSession {
  startTime: bigint;
  duration: number;
  blockedApps: string[];
  sessionType: SessionType;
}

export function useFocusSession(sessionType: 'focusMode' | 'studyMode') {
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);
  const [remainingTime, setRemainingTime] = useState(0);
  const startMutation = useStartFocusSession();
  const completeMutation = useCompleteFocusSession();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const sessionTypeEnum: SessionType = sessionType === 'focusMode' 
    ? SessionType.focusMode 
    : SessionType.studyMode;

  useEffect(() => {
    if (activeSession) {
      const endTime = Date.now() + remainingTime * 1000;
      
      intervalRef.current = setInterval(() => {
        const now = Date.now();
        const remaining = Math.max(0, Math.floor((endTime - now) / 1000));
        setRemainingTime(remaining);
        
        if (remaining === 0) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
          }
          // Auto-complete session when timer reaches 0
          completeMutation.mutate({
            sessionType: sessionTypeEnum,
            startTime: activeSession.startTime,
            blockedApps: activeSession.blockedApps,
          });
          setActiveSession(null);
        }
      }, 1000);

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }
  }, [activeSession, remainingTime, sessionTypeEnum, completeMutation]);

  const startSession = async (duration: number, blockedApps: string[]) => {
    try {
      const startTime = await startMutation.mutateAsync({
        sessionType: sessionTypeEnum,
        duration: BigInt(duration),
        blockedApps,
      });

      setActiveSession({
        startTime,
        duration,
        blockedApps,
        sessionType: sessionTypeEnum,
      });
      setRemainingTime(duration * 60); // Convert minutes to seconds
    } catch (error) {
      console.error('Failed to start session:', error);
    }
  };

  const stopSession = () => {
    if (activeSession) {
      completeMutation.mutate({
        sessionType: sessionTypeEnum,
        startTime: activeSession.startTime,
        blockedApps: activeSession.blockedApps,
      });
      
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      
      setActiveSession(null);
      setRemainingTime(0);
    }
  };

  return {
    activeSession,
    remainingTime,
    startSession,
    stopSession,
  };
}
