import { useGetTopApps } from './useQueries';

export function useScreenTime() {
  const { data: topApps, isLoading } = useGetTopApps();

  const totalMinutes = topApps?.reduce((sum, app) => sum + Number(app.totalDuration), 0) || 0;

  return {
    data: {
      totalMinutes,
      topApps: topApps || [],
    },
    isLoading,
  };
}
