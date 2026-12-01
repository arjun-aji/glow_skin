export type PillarIconName = 'skin' | 'hair' | 'wellness';

export interface PillarItem {
  id: string;
  title: string;
  description: string;
  icon: PillarIconName;
}

export const pillarsEyebrow = 'Why Glow Skin';
export const pillarsHeading = 'Care that feels as good as it works';

export const pillars: readonly PillarItem[] = [
  {
    id: 'skin',
    title: 'Skin',
    description:
      'Medical care for acne, pigmentation, and barrier repair, focused on steady skin health.',
    icon: 'skin',
  },
  {
    id: 'hair',
    title: 'Hair',
    description:
      'Scalp diagnostics and targeted hair therapies designed to reduce shedding and restore density.',
    icon: 'hair',
  },
  {
    id: 'wellness',
    title: 'Wellness',
    description:
      'Calm, restorative clinic visits that connect daily habits, nutrition, and dermatology.',
    icon: 'wellness',
  },
];
