import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { useFocusSession } from '@/hooks/useFocusSession';
import { BookOpen, Play, Square, Coffee } from 'lucide-react';
import { toast } from 'sonner';

const STUDY_DURATIONS = [
  { label: 'Quick Focus', minutes: 25, description: 'Pomodoro technique' },
  { label: 'Study Session', minutes: 45, description: 'Standard study block' },
  { label: 'Deep Work', minutes: 60, description: 'Extended focus time' },
  { label: 'Marathon', minutes: 90, description: 'Maximum concentration' },
];

export default function StudyMode() {
  const { activeSession, startSession, stopSession, remainingTime } = useFocusSession('studyMode');
  const [showBreakReminder, setShowBreakReminder] = useState(false);

  const handleStart = (minutes: number) => {
    startSession(minutes, []);
    toast.success(`Study session started for ${minutes} minutes!`);
  };

  const handleStop = () => {
    stopSession();
    setShowBreakReminder(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Show break reminder when timer reaches 0
  useState(() => {
    if (activeSession && remainingTime === 0) {
      setShowBreakReminder(true);
    }
  });

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <BookOpen className="h-6 w-6 text-primary" />
            Study Mode
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Dedicated study sessions with break reminders
          </p>
        </CardHeader>
      </Card>

      {/* Active Session Timer */}
      {activeSession && (
        <Card className="border-2 border-primary">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="text-7xl font-bold text-primary tabular-nums">
                {formatTime(remainingTime)}
              </div>
              <p className="text-lg text-muted-foreground">Keep studying! You're doing great.</p>
              <div className="pt-4">
                <Button
                  onClick={handleStop}
                  variant="outline"
                  size="lg"
                  className="w-full h-12"
                >
                  <Square className="h-5 w-5 mr-2" />
                  End Study Session
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Study Duration Selection */}
      {!activeSession && (
        <div className="grid gap-4">
          {STUDY_DURATIONS.map((preset) => (
            <Card key={preset.minutes} className="cursor-pointer hover:border-primary transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{preset.label}</h3>
                    <p className="text-sm text-muted-foreground">{preset.description}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{preset.minutes}</p>
                      <p className="text-xs text-muted-foreground">minutes</p>
                    </div>
                    <Button
                      onClick={() => handleStart(preset.minutes)}
                      size="lg"
                      className="h-12"
                    >
                      <Play className="h-5 w-5 mr-2" />
                      Start
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Study Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Study Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Find a quiet, comfortable place to study</li>
            <li>• Remove all distractions from your workspace</li>
            <li>• Take regular breaks to maintain focus</li>
            <li>• Stay hydrated and keep healthy snacks nearby</li>
            <li>• Review your notes after each study session</li>
          </ul>
        </CardContent>
      </Card>

      {/* Break Reminder Dialog */}
      <Dialog open={showBreakReminder} onOpenChange={setShowBreakReminder}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl">
              <Coffee className="h-6 w-6 text-primary" />
              Time for a Break!
            </DialogTitle>
            <DialogDescription className="text-base pt-4">
              Great work! You've completed your study session. Take a 5-10 minute break to rest your mind and body.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-muted-foreground">Break suggestions:</p>
            <ul className="mt-2 space-y-1 text-sm">
              <li>• Stretch and move around</li>
              <li>• Drink some water</li>
              <li>• Look away from screens</li>
              <li>• Take deep breaths</li>
            </ul>
          </div>
          <DialogFooter>
            <Button onClick={() => setShowBreakReminder(false)} className="w-full h-12">
              Got it!
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
