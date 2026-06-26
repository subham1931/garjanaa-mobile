export type GarjanLevelId = 'shor' | 'garjan' | 'awaaz' | 'roar';

export interface GarjanLevel {
  id: GarjanLevelId;
  label: string;
  min: number;
  max: number;
  emoji: string;
  description: string;
  adDiscountPercent: number;
}

export const GARJAN_LEVELS: GarjanLevel[] = [
  {
    id: 'shor',
    label: 'Shor',
    min: 0,
    max: 200,
    emoji: '🔊',
    description: 'New voice on Garjanaa',
    adDiscountPercent: 0,
  },
  {
    id: 'garjan',
    label: 'Garjan',
    min: 201,
    max: 500,
    emoji: '⚡',
    description: 'Regular contributor',
    adDiscountPercent: 5,
  },
  {
    id: 'awaaz',
    label: 'Awaaz',
    min: 501,
    max: 800,
    emoji: '🎯',
    description: 'Trusted voice in Bharat',
    adDiscountPercent: 10,
  },
  {
    id: 'roar',
    label: 'Roar',
    min: 801,
    max: 1000,
    emoji: '🦁',
    description: 'Platform leader — max perks',
    adDiscountPercent: 15,
  },
];

export function getGarjanLevel(score: number): GarjanLevel {
  const clamped = Math.max(0, Math.min(1000, score));
  return (
    GARJAN_LEVELS.find((l) => clamped >= l.min && clamped <= l.max) ??
    GARJAN_LEVELS[0]
  );
}

export function getAdDurationBonusDays(level: GarjanLevel): number {
  if (level.id === 'roar') return 3;
  if (level.id === 'awaaz') return 2;
  if (level.id === 'garjan') return 1;
  return 0;
}
