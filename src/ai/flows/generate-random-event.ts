'use server';

/**
 * @fileOverview A random event generator for the YerinSim game.
 *
 * - generateRandomEvent - A function that generates a random event based on Yerin's current stats.
 * - GenerateRandomEventInput - The input type for the generateRandomEvent function.
 * - GenerateRandomEventOutput - The return type for the generateRandomEvent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRandomEventInputSchema = z.object({
  happiness: z.number().describe('Yerin`s current happiness level.'),
  intelligence: z.number().describe('Yerin`s current intelligence level.'),
  energy: z.number().describe('Yerin`s current energy level.'),
  rareItemDropChance: z
    .number()
    .describe('The chance of dropping a rare item when the event is completed')
    .default(0.1),
});
export type GenerateRandomEventInput = z.infer<typeof GenerateRandomEventInputSchema>;

const GenerateRandomEventOutputSchema = z.object({
  eventDescription: z.string().describe('A description of the random event.'),
  statImpact: z
    .string()
    .describe('The impact of the event on Yerin`s stats (happiness, intelligence, energy).'),
  rareItemDropped: z.boolean().describe('Whether a rare item was dropped during the event'),
  rareItemName: z.string().optional().describe('The name of the rare item dropped, if any.'),
});
export type GenerateRandomEventOutput = z.infer<typeof GenerateRandomEventOutputSchema>;

export async function generateRandomEvent(input: GenerateRandomEventInput): Promise<GenerateRandomEventOutput> {
  return generateRandomEventFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRandomEventPrompt',
  input: {schema: GenerateRandomEventInputSchema},
  output: {schema: GenerateRandomEventOutputSchema},
  prompt: `You are a game master for YerinSim, a raising simulator game. Yerin has completed a task, and now you must generate a random event based on her current stats.

  Here are Yerin's current stats:
  - Happiness: {{happiness}}
  - Intelligence: {{intelligence}}
  - Energy: {{energy}}

  Describe the random event, what impact it has on Yerin's stats, and whether a rare item was dropped.

  Rare Item Drop Chance: {{rareItemDropChance}}

  Follow these rules:

  *   The event should be engaging, creative, and consistent with the game's theme of a nurturing character.
  *   If a rare item is dropped, provide a fun and creative name for it.
  *   The response should be formatted to match the output schema, so that it can be parsed by the game.
  *   Make the game be fun, interactive and surprising for the player, the player will feel happy to interact with the game.
  *   The player likes story based events and will give better feedback on events that looks like stories.
  `,
});

const generateRandomEventFlow = ai.defineFlow(
  {
    name: 'generateRandomEventFlow',
    inputSchema: GenerateRandomEventInputSchema,
    outputSchema: GenerateRandomEventOutputSchema,
  },
  async input => {
    const rareItemDropped = Math.random() < input.rareItemDropChance;
    let rareItemName = undefined;

    if (rareItemDropped) {
      const rareItems = [
        'Lucky Hairpin',
        'Intelligent Glasses',
        'Energy Drink',
        'Friendship Bracelet',
        'Inspiring Book',
      ];
      rareItemName = rareItems[Math.floor(Math.random() * rareItems.length)];
    }

    const {
      output,
    } = await prompt({
      ...input,
      rareItemDropped,
      rareItemName,
    });

    return {
      ...output,
      rareItemDropped,
      rareItemName,
    };
  }
);
