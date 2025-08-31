'use client';

import Image from 'next/image';
import { useGame } from '@/contexts/game-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { OUTFITS, ACCESSORIES } from '@/lib/config';
import type { Outfit, Accessory } from '@/lib/types';

export default function CharacterPanel() {
  const { outfit, accessory, setOutfit, setAccessory, isWorking, currentActivity } = useGame();
  const currentOutfit = OUTFITS.find((o) => o.id === outfit) || OUTFITS[0];

  const characterImage = isWorking && currentActivity ? currentActivity.image : currentOutfit.image;
  const characterAlt = isWorking && currentActivity ? currentActivity.name : currentOutfit.name;
  const characterHint = isWorking && currentActivity ? currentActivity.hint : currentOutfit.hint;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">예린</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="relative aspect-[2/3] w-full rounded-lg overflow-hidden bg-secondary">
          <Image
            key={characterImage}
            src={characterImage}
            alt={characterAlt}
            fill
            priority
            className="object-cover"
            data-ai-hint={characterHint}
          />
          {accessory !== 'none' && !isWorking && (
            <div className="absolute top-4 right-4 bg-primary/80 text-primary-foreground text-xs px-2 py-1 rounded-full backdrop-blur-sm">
              {ACCESSORIES.find((a) => a.id === accessory)?.name}
            </div>
          )}
        </div>
        <div className="space-y-4">
          <div>
            <Label htmlFor="outfit-select">의상</Label>
            <Select
              value={outfit}
              onValueChange={(value) => setOutfit(value as Outfit)}
              disabled={isWorking}
              name="outfit-select"
            >
              <SelectTrigger>
                <SelectValue placeholder="의상을 선택하세요" />
              </SelectTrigger>
              <SelectContent>
                {OUTFITS.map((o) => (
                  <SelectItem key={o.id} value={o.id}>
                    {o.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="accessory-select">악세서리</Label>
            <Select
              value={accessory}
              onValueChange={(value) => setAccessory(value as Accessory)}
              disabled={isWorking}
              name="accessory-select"
            >
              <SelectTrigger>
                <SelectValue placeholder="악세서리를 선택하세요" />
              </SelectTrigger>
              <SelectContent>
                {ACCESSORIES.map((a) => (
                  <SelectItem key={a.id} value={a.id}>
                    {a.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
