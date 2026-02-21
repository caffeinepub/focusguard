import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useWeeklyStats } from '@/hooks/useWeeklyStats';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingDown, TrendingUp, Calendar, Award } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function WeeklyAnalytics() {
  const { data, isLoading } = useWeeklyStats();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  const chartData = data?.dailyData || [];
  const productivityScore = data?.productivityScore || 0;
  const weekComparison = data?.weekComparison || 0;
  const isImprovement = weekComparison < 0;

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Productivity Score */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            Productivity Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center space-y-4">
            <div className="text-6xl font-bold text-primary">
              {Math.round(productivityScore)}
            </div>
            <div className="flex items-center justify-center gap-2">
              {isImprovement ? (
                <>
                  <TrendingDown className="h-5 w-5 text-green-500" />
                  <Badge variant="outline" className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20">
                    {Math.abs(weekComparison)} min less than last week
                  </Badge>
                </>
              ) : weekComparison > 0 ? (
                <>
                  <TrendingUp className="h-5 w-5 text-orange-500" />
                  <Badge variant="outline" className="bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20">
                    {weekComparison} min more than last week
                  </Badge>
                </>
              ) : (
                <Badge variant="outline">Same as last week</Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              {isImprovement
                ? 'Great job! You reduced your screen time.'
                : 'Keep working on reducing your screen time.'}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Weekly Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            7-Day Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="day" 
                  className="text-xs"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  className="text-xs"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: 'hsl(var(--popover-foreground))' }}
                />
                <Bar 
                  dataKey="minutes" 
                  fill="hsl(var(--primary))" 
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No weekly data available yet</p>
              <p className="text-sm mt-1">Start tracking to see your weekly trends</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Weekly Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">This Week</p>
              <p className="text-2xl font-bold">{data?.currentWeekTotal || 0}m</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Last Week</p>
              <p className="text-2xl font-bold">{data?.previousWeekTotal || 0}m</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Daily Average</p>
              <p className="text-2xl font-bold">{Math.round((data?.currentWeekTotal || 0) / 7)}m</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Best Day</p>
              <p className="text-2xl font-bold">
                {chartData.length > 0
                  ? chartData.reduce((min, day) => (day.minutes < min.minutes ? day : min)).day
                  : '-'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
