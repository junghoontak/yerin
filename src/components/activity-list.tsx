'use client';

import { useGame } from '@/contexts/game-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ACTIVITIES } from '@/lib/config';
import { LoaderCircle } from 'lucide-react';

export default function ActivityList() {
  const { isWorking, startActivity, currentActivity, activityProgress } = useGame();

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Activities</CardTitle>
        <CardDescription>Choose an activity for Yerin to do.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {isWorking && currentActivity && (
          <div className="space-y-2 p-4 bg-secondary rounded-lg">
            <div className="flex justify-between items-center text-sm font-medium">
              <span>{currentActivity.name} in progress...</span>
              <span>{Math.round(activityProgress)}%</span>
            </div>
            <Progress value={activityProgress} />
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
          {ACTIVITIES.map((activity) => (
            <Card key={activity.id} className="flex flex-col">
              <CardHeader className="flex-row items-center gap-4 space-y-0">
                <activity.icon className="h-8 w-8 text-primary" />
                <div>
                  <CardTitle className="text-lg">{activity.name}</CardTitle>
                  <CardDescription className="text-xs">{activity.description}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow flex items-end">
                <Button
                  onClick={() => startActivity(activity)}
                  disabled={isWorking}
                  className="w-full"
                >
                  {isWorking && currentActivity?.id === activity.id ? (
                    <LoaderCircle className="animate-spin" />
                  ) : (
                    `Start (${activity.duration}s)`
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
