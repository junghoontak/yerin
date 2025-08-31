'use client';

import { useGame } from '@/contexts/game-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Backpack, Sparkles } from 'lucide-react';

export default function InventoryPanel() {
  const { inventory } = useGame();

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Backpack className="h-6 w-6" />
          <CardTitle className="font-headline">Inventory</CardTitle>
        </div>
        <CardDescription>Rare items you have collected.</CardDescription>
      </CardHeader>
      <CardContent>
        {inventory.length > 0 ? (
          <ul className="space-y-2">
            {inventory.map((item, index) => (
              <li key={index} className="flex items-center gap-3 text-sm bg-secondary p-2 rounded-md">
                <Sparkles className="h-4 w-4 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-center text-muted-foreground py-4">Your inventory is empty.</p>
        )}
      </CardContent>
    </Card>
  );
}
