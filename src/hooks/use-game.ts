'use client';

import { useContext } from 'react';
import { GameContextType } from '@/lib/types';

// The actual context is created and provided in `game-context.tsx`.
// This file is a placeholder for a potential future refactor where context might be defined separately.
// For now, the hook is co-located with the provider.
// To satisfy the file creation, we point to the real implementation.
export { useGame } from '@/contexts/game-context';
