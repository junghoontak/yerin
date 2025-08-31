'use client';

import { useState } from 'react';
import Image from 'next/image';
import { GameProvider, useGame } from '@/contexts/game-context';
import CharacterPanel from '@/components/character-panel';
import StatsPanel from '@/components/stats-panel';
import InventoryPanel from '@/components/inventory-panel';
import ActivityList from '@/components/activity-list';
import EventDialog from '@/components/event-dialog';
import { Button } from '@/components/ui/button';
import { LoaderCircle, Home } from 'lucide-react';

function StartScreen({ onStartGame, onContinueGame }: { onStartGame: () => void; onContinueGame: () => void; }) {
  return (
    <div className="relative w-screen h-screen">
      <Image
        src="https://picsum.photos/seed/storybook-world/1920/1080"
        alt="게임 시작 화면"
        fill
        className="object-cover"
        data-ai-hint="storybook illustration cute"
      />
      <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center">
        <div className="text-center">
          <h1
            className="text-6xl md:text-8xl font-bold text-white mb-4"
            style={{
              textShadow:
                '0 0 10px #ff99cc, 0 0 20px #ff99cc, 0 0 30px #ff99cc, 0 0 40px #ff99cc',
            }}
          >
            예린이 키우기
          </h1>
          <p className="text-white text-xl">A raising sim by Gemini</p>
        </div>
        <div className="absolute bottom-20 flex gap-4">
          <Button
            onClick={onStartGame}
            className="bg-white/80 hover:bg-white text-pink-400 font-bold text-lg py-6 px-12 rounded-full shadow-lg transition-transform transform hover:scale-105"
          >
            게임 시작
          </Button>
          <Button
            onClick={onContinueGame}
            className="bg-pink-400/80 hover:bg-pink-400 text-white font-bold text-lg py-6 px-12 rounded-full shadow-lg transition-transform transform hover:scale-105"
          >
            이어하기
          </Button>
        </div>
      </div>
    </div>
  );
}


function GameUI({ onGoHome }: { onGoHome: () => void }) {
  const { isLoading, gameName, subTitle } = useGame();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
        <div className="flex items-center space-x-4 text-primary-foreground opacity-80">
           <LoaderCircle className="animate-spin h-12 w-12" />
           <span className="text-2xl font-headline">예린이 키우기 로딩중...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen text-foreground font-body">
      <header className="py-6 px-4 md:px-8 flex justify-between items-center">
        <Button variant="ghost" size="icon" onClick={onGoHome} className="invisible md:visible">
          <Home className="h-6 w-6" />
        </Button>
        <div className="text-center">
          <h1 className="text-4xl font-headline font-bold tracking-tight text-foreground/80">
            {gameName}
          </h1>
          <p className="text-center text-muted-foreground mt-1">{subTitle}</p>
        </div>
        <div className="w-10 md:w-auto">
         <Button variant="ghost" size="icon" onClick={onGoHome} className="md:hidden">
            <Home className="h-6 w-6" />
          </Button>
        </div>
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
  const [gameStarted, setGameStarted] = useState(false);
  const [gameKey, setGameKey] = useState(Date.now());

  const handleStartGame = () => {
    localStorage.removeItem('yerinSimGameState');
    setGameKey(Date.now()); // Force re-mount of GameProvider
    setGameStarted(true);
  };
  
  const handleContinueGame = () => {
    setGameKey(Date.now());
    setGameStarted(true);
  };

  const handleGoHome = () => {
    setGameStarted(false);
  }

  if (!gameStarted) {
    return <StartScreen onStartGame={handleStartGame} onContinueGame={handleContinueGame} />;
  }

  return (
    <GameProvider key={gameKey}>
      <GameUI onGoHome={handleGoHome} />
    </GameProvider>
  );
}
