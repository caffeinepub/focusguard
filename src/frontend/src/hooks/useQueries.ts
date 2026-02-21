import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { AppUsage, SessionType, AppName, Minutes } from '../backend';

export function useGetTopApps() {
  const { actor, isFetching } = useActor();

  return useQuery<AppUsage[]>({
    queryKey: ['topApps'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTopApps();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useStartScreenTimeSession() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (appName: AppName) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.startScreenTimeSession(appName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['topApps'] });
    },
  });
}

export function useStopScreenTimeSession() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ appName, startTime }: { appName: AppName; startTime: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.stopScreenTimeSession(appName, startTime);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['topApps'] });
    },
  });
}

export function useSetAppLimit() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ appName, dailyLimit }: { appName: AppName; dailyLimit: Minutes }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.setAppLimit(appName, BigInt(dailyLimit));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appLimits'] });
    },
  });
}

export function useCheckAppLimit() {
  const { actor, isFetching } = useActor();

  return useMutation({
    mutationFn: async (appName: AppName) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.isAppLimitExceeded(appName);
    },
  });
}

export function useStartFocusSession() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      sessionType,
      duration,
      blockedApps,
    }: {
      sessionType: SessionType;
      duration: Minutes;
      blockedApps: AppName[];
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.startFocusSession(sessionType, BigInt(duration), blockedApps);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['focusSessions'] });
    },
  });
}

export function useCompleteFocusSession() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      sessionType,
      startTime,
      blockedApps,
    }: {
      sessionType: SessionType;
      startTime: bigint;
      blockedApps: AppName[];
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.completeFocusSession(sessionType, startTime, blockedApps);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['focusSessions'] });
      queryClient.invalidateQueries({ queryKey: ['topApps'] });
    },
  });
}

export function useGetCompletedFocusSessions() {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['focusSessions'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCompletedFocusSessions();
    },
    enabled: !!actor && !isFetching,
  });
}
