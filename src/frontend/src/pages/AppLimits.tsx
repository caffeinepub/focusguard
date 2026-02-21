import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useAppLimits } from '@/hooks/useAppLimits';
import { Shield, Lock, Unlock, Plus, Save } from 'lucide-react';
import { toast } from 'sonner';

export default function AppLimits() {
  const { limits, setLimit, checkLimit } = useAppLimits();
  const [newAppName, setNewAppName] = useState('');
  const [newAppLimit, setNewAppLimit] = useState('60');
  const [editingApp, setEditingApp] = useState<string | null>(null);
  const [editLimit, setEditLimit] = useState('');

  const handleAddLimit = () => {
    if (!newAppName.trim()) {
      toast.error('Please enter an app name');
      return;
    }
    const limitMinutes = parseInt(newAppLimit);
    if (isNaN(limitMinutes) || limitMinutes <= 0) {
      toast.error('Please enter a valid time limit');
      return;
    }
    
    setLimit(newAppName.trim(), limitMinutes);
    setNewAppName('');
    setNewAppLimit('60');
    toast.success(`Limit set for ${newAppName}`);
  };

  const handleUpdateLimit = (appName: string) => {
    const limitMinutes = parseInt(editLimit);
    if (isNaN(limitMinutes) || limitMinutes <= 0) {
      toast.error('Please enter a valid time limit');
      return;
    }
    
    setLimit(appName, limitMinutes);
    setEditingApp(null);
    toast.success(`Limit updated for ${appName}`);
  };

  const startEditing = (appName: string, currentLimit: number) => {
    setEditingApp(appName);
    setEditLimit(currentLimit.toString());
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Shield className="h-6 w-6 text-primary" />
            App Limits
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Set daily time limits for apps to help you stay focused
          </p>
        </CardHeader>
      </Card>

      {/* Add New Limit */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Plus className="h-5 w-5" />
            Add New Limit
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="appName">App Name</Label>
            <Input
              id="appName"
              placeholder="e.g., Instagram, TikTok, YouTube"
              value={newAppName}
              onChange={(e) => setNewAppName(e.target.value)}
              className="h-12"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="timeLimit">Daily Limit (minutes)</Label>
            <Input
              id="timeLimit"
              type="number"
              min="1"
              placeholder="60"
              value={newAppLimit}
              onChange={(e) => setNewAppLimit(e.target.value)}
              className="h-12"
            />
          </div>
          <Button onClick={handleAddLimit} className="w-full h-12" size="lg">
            <Plus className="h-5 w-5 mr-2" />
            Add Limit
          </Button>
        </CardContent>
      </Card>

      {/* App Category Icons */}
      <div className="flex justify-center">
        <img 
          src="/assets/generated/app-category-icons.dim_512x128.png" 
          alt="App Categories" 
          className="h-16 opacity-60"
        />
      </div>

      {/* Current Limits */}
      <Card>
        <CardHeader>
          <CardTitle>Active Limits</CardTitle>
        </CardHeader>
        <CardContent>
          {limits.length > 0 ? (
            <div className="space-y-3">
              {limits.map((limit) => {
                const isExceeded = checkLimit(limit.appName);
                const isEditing = editingApp === limit.appName;
                
                return (
                  <div
                    key={limit.appName}
                    className="flex items-center justify-between p-4 rounded-lg border bg-card"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      {isExceeded ? (
                        <Lock className="h-5 w-5 text-destructive" />
                      ) : (
                        <Unlock className="h-5 w-5 text-green-500" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium">{limit.appName}</p>
                        {isEditing ? (
                          <div className="flex items-center gap-2 mt-2">
                            <Input
                              type="number"
                              min="1"
                              value={editLimit}
                              onChange={(e) => setEditLimit(e.target.value)}
                              className="h-10 w-24"
                            />
                            <Button
                              size="sm"
                              onClick={() => handleUpdateLimit(limit.appName)}
                            >
                              <Save className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setEditingApp(null)}
                            >
                              Cancel
                            </Button>
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            {limit.dailyLimit} minutes daily
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {isExceeded ? (
                        <Badge variant="destructive">Locked</Badge>
                      ) : (
                        <Badge variant="outline" className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20">
                          Active
                        </Badge>
                      )}
                      {!isEditing && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => startEditing(limit.appName, limit.dailyLimit)}
                        >
                          Edit
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Shield className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No app limits set yet</p>
              <p className="text-sm mt-1">Add limits above to start managing your app usage</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
