import type { LucideIcon } from 'lucide-react';
import type { GenerateRandomEventOutput } from '@/ai/flows/generate-random-event';

export interface Stats {
  happiness: number;
  intelligence: number;
  energy: number;
}

export interface Activity {
  id: string;
  name: string;
  description: string;
  duration: number; // in seconds
  statModifiers: Partial<Stats>;
  icon: LucideIcon;
  image: string;
  hint: string;
}

export type Outfit = 'default' | 'pajamas' | 'dress';
export type Accessory = 'none' | 'glasses' | 'hat';

export interface GameState {
  stats: Stats;
  outfit: Outfit;
  accessory: Accessory;
  inventory: string[];
  lastResetTime: number;
}

export interface GameContextType extends GameState {
  isLoading: boolean;
  isWorking: boolean;
  currentActivity: Activity | null;
  activityProgress: number;
  event: GenerateRandomEventOutput | null;
  startActivity: (activity: Activity) => void;
  closeEventDialog: () => void;
  setOutfit: (outfit: Outfit) => void;
  setAccessory: (accessory: Accessory) => void;
  gameName: string;
  subTitle: string;
}
