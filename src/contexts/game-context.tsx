'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { GameState, GameContextType, Activity, Outfit, Accessory } from '@/lib/types';
import type { GenerateRandomEventOutput } from '@/ai/flows/generate-random-event';
import {
  INITIAL_STATS,
  LOCAL_STORAGE_KEY,
  DAILY_RESET_DURATION,
  STAT_MIN,
  STAT_MAX,
  RARE_ITEM_DROP_CHANCE,
  GAME_NAME,
  SUBTITLE,
} from '@/lib/config';
import { createEvent } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

const GameContext = createContext<GameContextType | undefined>(undefined);

const initialState: GameState = {
  stats: INITIAL_STATS,
  outfit: 'default',
  accessory: 'none',
  inventory: [],
  lastResetTime: Date.now(),
};

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [gameState, setGameState] = useState<GameState>(initialState);
  const [isLoading, setIsLoading] = useState(true);
  const [isWorking, setIsWorking] = useState(false);
  const [currentActivity, setCurrentActivity] = useState<Activity | null>(null);
  const [activityProgress, setActivityProgress] = useState(0);
  const [event, setEvent] = useState<GenerateRandomEventOutput | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const savedStateJSON = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedStateJSON) {
        const savedState: GameState = JSON.parse(savedStateJSON);
        const now = Date.now();
        if (now - savedState.lastResetTime > DAILY_RESET_DURATION) {
          const newGameState = { ...initialState, lastResetTime: now };
          setGameState(newGameState);
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newGameState));
        } else {
          setGameState(savedState);
        }
      } else {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialState));
      }
    } catch (error) {
      console.error('Failed to load game state:', error);
      setGameState(initialState);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveGameState = useCallback((newState: GameState) => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newState));
    } catch (error) {
      console.error('Failed to save game state:', error);
    }
  }, []);

  const updateState = (updates: Partial<GameState>) => {
    setGameState(prevState => {
      const newState = { ...prevState, ...updates };
      saveGameState(newState);
      return newState;
    });
  };

  const setOutfit = (outfit: Outfit) => updateState({ outfit });
  const setAccessory = (accessory: Accessory) => updateState({ accessory });

  const startActivity = async (activity: Activity) => {
    if (isWorking) return;

    const energyCost = activity.statModifiers.energy ? Math.abs(activity.statModifiers.energy) : 0;
    if (gameState.stats.energy < energyCost) {
      toast({
        title: "Not enough energy!",
        description: "Yerin is too tired to do this activity. Try napping to restore energy.",
        variant: 'destructive',
      });
      return;
    }

    setIsWorking(true);
    setCurrentActivity(activity);
    setActivityProgress(0);

    const interval = setInterval(() => {
      setActivityProgress(prev => prev + 100 / (activity.duration * 10));
    }, 100);

    setTimeout(async () => {
      clearInterval(interval);
      setActivityProgress(100);

      const newStats = { ...gameState.stats };
      for (const key in activity.statModifiers) {
        const statKey = key as keyof typeof newStats;
        newStats[statKey] = Math.max(
          STAT_MIN,
          Math.min(STAT_MAX, newStats[statKey] + (activity.statModifiers[statKey] || 0))
        );
      }
      
      let newInventory = [...gameState.inventory];
      
      try {
        const eventResult = await createEvent({
          ...gameState.stats,
          rareItemDropChance: RARE_ITEM_DROP_CHANCE,
        });
        
        if (eventResult.rareItemDropped && eventResult.rareItemName) {
          if(!newInventory.includes(eventResult.rareItemName)){
            newInventory.push(eventResult.rareItemName);
          }
        }
        setEvent(eventResult);
      } catch (error) {
         toast({
          title: "An unexpected error occurred",
          description: "Could not generate an event. Please try again.",
          variant: "destructive",
        });
      }

      updateState({ stats: newStats, inventory: newInventory });
      
      setTimeout(() => {
          setIsWorking(false);
          setCurrentActivity(null);
          setActivityProgress(0);
      }, 500);

    }, activity.duration * 1000);
  };

  const closeEventDialog = () => {
    setEvent(null);
  };

  const value: GameContextType = {
    ...gameState,
    isLoading,
    isWorking,
    currentActivity,
    activityProgress,
    event,
    startActivity,
    closeEventDialog,
    setOutfit,
    setAccessory,
    gameName: GAME_NAME,
    subTitle: SUBTITLE,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
