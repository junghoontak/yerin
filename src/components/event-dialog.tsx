'use client';

import { useGame } from '@/contexts/game-context';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Gift, Sparkles } from 'lucide-react';

export default function EventDialog() {
  const { event, closeEventDialog } = useGame();

  const isOpen = event !== null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeEventDialog()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-headline">
            <Gift className="h-5 w-5 text-primary" />
            A Random Event Occurred!
          </DialogTitle>
          <DialogDescription className="pt-2 text-left">
            {event?.eventDescription}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <p className="text-sm text-muted-foreground">{event?.statImpact}</p>
          {event?.rareItemDropped && (
            <div className="flex items-center gap-2 bg-secondary p-3 rounded-lg border border-primary/20">
              <Sparkles className="h-5 w-5 text-primary" />
              <div>
                <p className="font-semibold">Rare Item Found!</p>
                <p className="text-sm text-foreground">{event.rareItemName}</p>
              </div>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button onClick={closeEventDialog}>Continue</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
