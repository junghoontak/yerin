'use server';

import { generateRandomEvent, type GenerateRandomEventInput, type GenerateRandomEventOutput } from '@/ai/flows/generate-random-event';

export async function createEvent(input: GenerateRandomEventInput): Promise<GenerateRandomEventOutput> {
  try {
    const event = await generateRandomEvent(input);
    return event;
  } catch (error) {
    console.error('Error generating event:', error);
    // Return a default error event that is still valid
    return {
      eventDescription: '활동 후 예린이는 조용히 생각에 잠겼습니다. 세상이 조금 더 평온해진 것 같아요.',
      statImpact: '평화로운 순간, 능력치에 큰 변화는 없습니다.',
      rareItemDropped: false,
    };
  }
}
