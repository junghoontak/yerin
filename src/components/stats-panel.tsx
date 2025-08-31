'use client';

import { useGame } from '@/contexts/game-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Heart, BrainCircuit, Battery } from 'lucide-react';

const statIcons = {
  happiness: <Heart className="h-5 w-5 text-red-400" />,
  intelligence: <BrainCircuit className="h-5 w-5 text-blue-400" />,
  energy: <Battery className="h-5 w-5 text-green-400" />,
};

const statNames: { [key: string]: string } = {
  happiness: '행복',
  intelligence: '지능',
  energy: '에너지',
};

export default function StatsPanel() {
  const { stats } = useGame();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">상태</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {Object.entries(stats).map(([key, value]) => (
          <div key={key} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {statIcons[key as keyof typeof statIcons]}
                <span className="text-sm font-medium capitalize">{statNames[key]}</span>
              </div>
              <span className="text-sm font-semibold text-muted-foreground">{value} / 100</span>
            </div>
            <Progress value={value} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
