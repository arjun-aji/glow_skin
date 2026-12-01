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
      'Targeted dermatology for acne, pigmentation, and barrier health—built around sustainable, long-term radiance.',
    icon: 'skin',
  },
  {
    id: 'hair',
    title: 'Hair',
    description:
      'Root-cause scalp diagnostics and regenerative hair therapies designed to restore density, strength, and confidence.',
    icon: 'hair',
  },
  {
    id: 'wellness',
    title: 'Wellness',
    description:
      'Calm, restorative clinical rituals that align lifestyle, nutrition, and dermatological science for lasting balance.',
    icon: 'wellness',
  },
];
