import type { Activity, Stats, Outfit, Accessory } from './types';
import { BookOpenText, Wind, BedDouble } from 'lucide-react';

export const GAME_NAME = 'YerinSim';
export const SUBTITLE = '예린이 키우기';

export const INITIAL_STATS: Stats = {
  happiness: 50,
  intelligence: 20,
  energy: 80,
};

export const ACTIVITIES: Activity[] = [
  {
    id: 'read_book',
    name: 'Read a book',
    description: 'Boosts intelligence, but consumes some energy.',
    duration: 5,
    statModifiers: { intelligence: 10, energy: -5, happiness: 5 },
    icon: BookOpenText,
  },
  {
    id: 'play_outside',
    name: 'Play outside',
    description: 'Greatly boosts happiness and consumes energy.',
    duration: 4,
    statModifiers: { happiness: 15, energy: -10 },
    icon: Wind,
  },
  {
    id: 'take_nap',
    name: 'Take a nap',
    description: 'Restores energy, but might decrease happiness a little.',
    duration: 6,
    statModifiers: { energy: 30, happiness: -5 },
    icon: BedDouble,
  },
];

export const OUTFITS: { id: Outfit; name: string; image: string; hint: string }[] = [
  { id: 'default', name: 'Casual Wear', image: 'https://picsum.photos/seed/yerin-default/400/600', hint: 'girl smiling' },
  { id: 'pajamas', name: 'Pajamas', image: 'https://picsum.photos/seed/yerin-pajamas/400/600', hint: 'girl sleeping' },
  { id: 'dress', name: 'Pretty Dress', image: 'https://picsum.photos/seed/yerin-dress/400/600', hint: 'girl elegant' },
];

export const ACCESSORIES: { id: Accessory; name: string }[] = [
  { id: 'none', name: 'None' },
  { id: 'glasses', name: 'Glasses' },
  { id: 'hat', name: 'Hat' },
];

export const RARE_ITEM_DROP_CHANCE = 0.2;
export const STAT_MIN = 0;
export const STAT_MAX = 100;
export const LOCAL_STORAGE_KEY = 'yerinSimGameState';
export const DAILY_RESET_DURATION = 24 * 60 * 60 * 1000; // 24 hours
