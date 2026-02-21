import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useScreenTime } from '@/hooks/useScreenTime';
import { Clock, TrendingDown, Smartphone } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function Dashboard() {
  const { data, isLoading } = useScreenTime();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  const hours = Math.floor((data?.totalMinutes || 0) / 60);
  const minutes = (data?.totalMinutes || 0) % 60;
  const dailyLimit = 180; // 3 hours default
  const percentage = Math.min(((data?.totalMinutes || 0) / dailyLimit) * 100, 100);

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Hero Card */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Clock className="h-6 w-6 text-primary" />
            Today's Screen Time
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-5xl font-bold text-primary">
              {hours}h {minutes}m
            </div>
            <p className="text-sm text-muted-foreground mt-2">Total time today</p>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Daily Goal Progress</span>
              <span className="font-medium">{Math.round(percentage)}%</span>
            </div>
            <Progress value={percentage} className="h-3" />
            <p className="text-xs text-muted-foreground text-center">
              {percentage < 100 ? `${dailyLimit - (data?.totalMinutes || 0)} minutes remaining` : 'Daily limit reached!'}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Top Apps */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="h-5 w-5 text-primary" />
            Most Used Apps
          </CardTitle>
        </CardHeader>
        <CardContent>
          {data?.topApps && data.topApps.length > 0 ? (
            <div className="space-y-4">
              {data.topApps.map((app, index) => {
                const appHours = Math.floor(Number(app.totalDuration) / 60);
                const appMinutes = Number(app.totalDuration) % 60;
                const appPercentage = ((Number(app.totalDuration) / (data.totalMinutes || 1)) * 100);
                
                return (
                  <div key={app.appName} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium">{app.appName}</p>
                          <p className="text-sm text-muted-foreground">
                            {appHours > 0 ? `${appHours}h ` : ''}{appMinutes}m
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{Math.round(appPercentage)}%</p>
                      </div>
                    </div>
                    <Progress value={appPercentage} className="h-2" />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <TrendingDown className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No app usage data yet</p>
              <p className="text-sm mt-1">Start tracking to see your most used apps</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold">{data?.topApps?.length || 0}</p>
              <p className="text-sm text-muted-foreground mt-1">Apps Used</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold">{data?.totalMinutes || 0}</p>
              <p className="text-sm text-muted-foreground mt-1">Total Minutes</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
