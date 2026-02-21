import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useFocusSession } from '@/hooks/useFocusSession';
import { Target, Play, Square } from 'lucide-react';
import { toast } from 'sonner';

const COMMON_APPS = [
  'Instagram',
  'TikTok',
  'YouTube',
  'Facebook',
  'Twitter',
  'Snapchat',
  'WhatsApp',
  'Telegram',
];

export default function FocusMode() {
  const { activeSession, startSession, stopSession, remainingTime } = useFocusSession('focusMode');
  const [selectedApps, setSelectedApps] = useState<string[]>([]);
  const [duration, setDuration] = useState(30);

  const toggleApp = (app: string) => {
    setSelectedApps((prev) =>
      prev.includes(app) ? prev.filter((a) => a !== app) : [...prev, app]
    );
  };

  const handleStart = () => {
    if (selectedApps.length === 0) {
      toast.error('Please select at least one app to block');
      return;
    }
    startSession(duration, selectedApps);
    toast.success('Focus mode started!');
  };

  const handleStop = () => {
    stopSession();
    setSelectedApps([]);
    toast.success('Focus session completed!');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Target className="h-6 w-6 text-primary" />
            Focus Mode
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Block distracting apps and stay focused on your tasks
          </p>
        </CardHeader>
      </Card>

      {/* Illustration */}
      <div className="flex justify-center">
        <img
          src="/assets/generated/focus-mode-illustration.dim_400x300.png"
          alt="Focus Mode"
          className="max-w-full h-auto rounded-lg"
        />
      </div>

      {/* Timer Display */}
      {activeSession && (
        <Card className="border-2 border-primary">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="text-6xl font-bold text-primary tabular-nums">
                {formatTime(remainingTime)}
              </div>
              <p className="text-sm text-muted-foreground">Time Remaining</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {activeSession.blockedApps.map((app) => (
                  <span
                    key={app}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                  >
                    {app}
                  </span>
                ))}
              </div>
              <Button
                onClick={handleStop}
                variant="destructive"
                size="lg"
                className="w-full h-12 mt-4"
              >
                <Square className="h-5 w-5 mr-2" />
                End Focus Session
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Session Setup */}
      {!activeSession && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Duration</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {[15, 30, 45, 60, 90, 120].map((mins) => (
                  <Button
                    key={mins}
                    variant={duration === mins ? 'default' : 'outline'}
                    onClick={() => setDuration(mins)}
                    className="h-12"
                  >
                    {mins} min
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Select Apps to Block</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {COMMON_APPS.map((app) => (
                  <div key={app} className="flex items-center space-x-3 p-3 rounded-lg border">
                    <Checkbox
                      id={app}
                      checked={selectedApps.includes(app)}
                      onCheckedChange={() => toggleApp(app)}
                    />
                    <Label htmlFor={app} className="flex-1 cursor-pointer font-medium">
                      {app}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Button
            onClick={handleStart}
            size="lg"
            className="w-full h-12"
            disabled={selectedApps.length === 0}
          >
            <Play className="h-5 w-5 mr-2" />
            Start Focus Session
          </Button>
        </>
      )}
    </div>
  );
}
