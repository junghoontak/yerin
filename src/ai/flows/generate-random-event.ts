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
  happiness: z.number().describe('예린이의 현재 행복도'),
  intelligence: z.number().describe('예린이의 현재 지능'),
  energy: z.number().describe('예린이의 현재 에너지'),
  rareItemDropChance: z
    .number()
    .describe('이벤트 완료 시 희귀 아이템 획득 확률')
    .default(0.1),
});
export type GenerateRandomEventInput = z.infer<typeof GenerateRandomEventInputSchema>;

const GenerateRandomEventOutputSchema = z.object({
  eventDescription: z.string().describe('랜덤 이벤트에 대한 설명'),
  statImpact: z
    .string()
    .describe('이벤트가 예린이의 능력치(행복, 지능, 에너지)에 미치는 영향'),
  rareItemDropped: z.boolean().describe('이벤트 중 희귀 아이템을 획득했는지 여부'),
  rareItemName: z.string().optional().describe('획득한 희귀 아이템의 이름 (있을 경우)'),
});
export type GenerateRandomEventOutput = z.infer<typeof GenerateRandomEventOutputSchema>;

export async function generateRandomEvent(input: GenerateRandomEventInput): Promise<GenerateRandomEventOutput> {
  return generateRandomEventFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRandomEventPrompt',
  input: {schema: GenerateRandomEventInputSchema},
  output: {schema: GenerateRandomEventOutputSchema},
  prompt: `당신은 육성 시뮬레이션 게임 '예린심'의 게임 마스터입니다. 예린이가 과제를 완료했으며, 이제 당신은 그녀의 현재 능력치를 기반으로 랜덤 이벤트를 생성해야 합니다.

  예린이의 현재 능력치는 다음과 같습니다:
  - 행복: {{happiness}}
  - 지능: {{intelligence}}
  - 에너지: {{energy}}

  랜덤 이벤트, 그것이 예린이의 능력치에 미치는 영향, 그리고 희귀 아이템 획득 여부를 설명해주세요.

  희귀 아이템 획득 확률: {{rareItemDropChance}}

  다음 규칙을 따라주세요:

  *   이벤트는 매력적이고 창의적이며, 캐릭터를 육성하는 게임의 테마와 일관성이 있어야 합니다.
  *   희귀 아이템을 획득했다면, 재미있고 창의적인 이름을 붙여주세요.
  *   응답은 게임에서 파싱할 수 있도록 출력 스키마 형식에 맞춰야 합니다.
  *   게임이 플레이어에게 재미있고, 상호작용적이며, 놀라움을 선사하도록 만들어 플레이어가 게임과 상호작용하며 행복을 느끼게 해주세요.
  *   플레이어는 이야기 기반의 이벤트를 좋아하며, 이야기처럼 보이는 이벤트에 더 좋은 피드백을 줄 것입니다.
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
        '행운의 머리핀',
        '지적인 안경',
        '에너지 드링크',
        '우정 팔찌',
        '영감을 주는 책',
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
