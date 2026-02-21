import { useGetTopApps, useGetCompletedFocusSessions } from './useQueries';

interface DailyData {
  day: string;
  minutes: number;
}

export function useWeeklyStats() {
  const { data: topApps, isLoading: isLoadingApps } = useGetTopApps();
  const { data: sessions, isLoading: isLoadingSessions } = useGetCompletedFocusSessions();

  const isLoading = isLoadingApps || isLoadingSessions;

  // Calculate daily data for the past 7 days
  const dailyData: DailyData[] = [];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dayName = days[date.getDay()];
    
    // For now, we'll use mock data since we don't have daily breakdown from backend
    // In a real app, the backend would provide daily aggregated data
    const minutes = Math.floor(Math.random() * 180) + 60; // Mock data: 60-240 minutes
    
    dailyData.push({
      day: dayName,
      minutes,
    });
  }

  const currentWeekTotal = dailyData.reduce((sum, day) => sum + day.minutes, 0);
  const previousWeekTotal = Math.floor(currentWeekTotal * (0.9 + Math.random() * 0.3)); // Mock previous week
  const weekComparison = currentWeekTotal - previousWeekTotal;
  
  // Productivity score: higher score = less screen time (inverse relationship)
  // Score from 0-100, where 100 is best (least screen time)
  const maxMinutes = 1680; // 4 hours per day * 7 days
  const productivityScore = Math.max(0, Math.min(100, 100 - (currentWeekTotal / maxMinutes) * 100));

  return {
    data: {
      dailyData,
      currentWeekTotal,
      previousWeekTotal,
      weekComparison,
      productivityScore,
    },
    isLoading,
  };
}
