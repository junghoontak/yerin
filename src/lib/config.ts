import type { Activity, Stats, Outfit, Accessory } from './types';
import { BookOpenText, Wind, BedDouble, Utensils, School, ToyBrick, PartyPopper } from 'lucide-react';

export const GAME_NAME = '예린이 키우기';
export const SUBTITLE = 'A raising sim by Gemini';

export const INITIAL_STATS: Stats = {
  happiness: 50,
  intelligence: 20,
  energy: 80,
};

export const ACTIVITIES: Activity[] = [
  {
    id: 'read_book',
    name: '책 읽기',
    description: '지능을 높이지만 약간의 에너지를 소모합니다.',
    duration: 5,
    statModifiers: { intelligence: 10, energy: -5, happiness: 5 },
    icon: BookOpenText,
    image: 'https://picsum.photos/seed/storybook-reading/400/600',
    hint: 'storybook illustration reading',
  },
  {
    id: 'play_outside',
    name: '밖에서 놀기',
    description: '행복을 크게 높이고 에너지를 소모합니다.',
    duration: 4,
    statModifiers: { happiness: 15, energy: -10 },
    icon: Wind,
    image: 'https://picsum.photos/seed/storybook-playing/400/600',
    hint: 'storybook illustration playing',
  },
  {
    id: 'take_nap',
    name: '낮잠 자기',
    description: '에너지를 회복하지만 행복이 약간 감소할 수 있습니다.',
    duration: 6,
    statModifiers: { energy: 30, happiness: -5 },
    icon: BedDouble,
    image: 'https://picsum.photos/seed/storybook-napping/400/600',
    hint: 'storybook illustration napping',
  },
  {
    id: 'eat_meal',
    name: '밥 먹기',
    description: '행복과 에너지를 증가시킵니다.',
    duration: 3,
    statModifiers: { happiness: 10, energy: 15 },
    icon: Utensils,
    image: 'https://picsum.photos/seed/storybook-eating/400/600',
    hint: 'storybook illustration eating',
  },
  {
    id: 'go_to_daycare',
    name: '어린이집 가기',
    description: '지능과 행복을 높이지만 에너지를 많이 소모합니다.',
    duration: 8,
    statModifiers: { intelligence: 15, happiness: 10, energy: -20 },
    icon: School,
    image: 'https://picsum.photos/seed/storybook-daycare/400/600',
    hint: 'storybook illustration daycare',
  },
  {
    id: 'play_with_dolls',
    name: '인형놀이 하기',
    description: '행복과 지능을 약간 높여줍니다.',
    duration: 5,
    statModifiers: { happiness: 15, intelligence: 5, energy: -5 },
    icon: ToyBrick,
    image: 'https://picsum.photos/seed/storybook-dolls/400/600',
    hint: 'storybook illustration dolls',
  },
  {
    id: 'party',
    name: '파티하기',
    description: '행복을 크게 높이고 에너지도 얻습니다.',
    duration: 7,
    statModifiers: { happiness: 20, energy: 5 },
    icon: PartyPopper,
    image: 'https://picsum.photos/seed/storybook-partying/400/600',
    hint: 'storybook illustration party',
  },
];

export const OUTFITS: { id: Outfit; name: string; image: string; hint: string }[] = [
  { id: 'default', name: '평상복', image: 'https://picsum.photos/seed/storybook-default/400/600', hint: 'storybook illustration smiling' },
  { id: 'pajamas', name: '파자마', image: 'https://picsum.photos/seed/storybook-pajamas/400/600', hint: 'storybook illustration sleeping' },
  { id: 'dress', name: '예쁜 드레스', image: 'https://picsum.photos/seed/storybook-dress/400/600', hint: 'storybook illustration elegant' },
];

export const ACCESSORIES: { id: Accessory; name: string }[] = [
  { id: 'none', name: '없음' },
  { id: 'glasses', name: '안경' },
  { id: 'hat', name: '모자' },
];

export const RARE_ITEM_DROP_CHANCE = 0.2;
export const STAT_MIN = 0;
export const STAT_MAX = 100;
export const LOCAL_STORAGE_KEY = 'yerinSimGameState';
export const DAILY_RESET_DURATION = 24 * 60 * 60 * 1000; // 24 hours
