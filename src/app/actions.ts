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
      eventDescription: 'After the activity, Yerin took a moment to quietly reflect. The world seems a little calmer now.',
      statImpact: 'A moment of peace, with no significant change in stats.',
      rareItemDropped: false,
    };
  }
}
