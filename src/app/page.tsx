'use client';

import { GameProvider, useGame } from '@/contexts/game-context';
import CharacterPanel from '@/components/character-panel';
import StatsPanel from '@/components/stats-panel';
import InventoryPanel from '@/components/inventory-panel';
import ActivityList from '@/components/activity-list';
import EventDialog from '@/components/event-dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Heart, BrainCircuit, Battery, LoaderCircle } from 'lucide-react';

function GameUI() {
  const { isLoading, gameName, subTitle } = useGame();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
        <div className="flex items-center space-x-4 text-primary-foreground opacity-80">
           <LoaderCircle className="animate-spin h-12 w-12" />
           <span className="text-2xl font-headline">Loading YerinSim...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen text-foreground font-body">
      <header className="py-6 px-4 md:px-8">
        <h1 className="text-4xl font-headline font-bold text-center tracking-tight text-foreground/80">
          {gameName}
        </h1>
        <p className="text-center text-muted-foreground mt-1">{subTitle}</p>
      </header>
      <main className="container mx-auto p-4 md:px-8 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <aside className="lg:col-span-1 flex flex-col gap-8">
            <CharacterPanel />
            <StatsPanel />
            <InventoryPanel />
          </aside>
          <section className="lg:col-span-2">
            <ActivityList />
          </section>
        </div>
      </main>
      <EventDialog />
    </div>
  );
}

export default function HomePage() {
  return (
    <GameProvider>
      <GameUI />
    </GameProvider>
  );
}
