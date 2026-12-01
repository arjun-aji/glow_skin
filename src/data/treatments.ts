export type TreatmentIconName =
  | 'acne'
  | 'pigmentation'
  | 'laser'
  | 'hair'
  | 'antiageing'
  | 'consultation';

export interface TreatmentItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: TreatmentIconName;
  href: string;
}

export const treatmentsEyebrow = 'Treatments';
export const treatmentsHeading = 'What we can help you with';

export const treatments: readonly TreatmentItem[] = [
  {
    id: 'acne-scar-care',
    slug: 'acne-scar-care',
    title: 'Acne & Scar Care',
    description:
      'Medical acne control paired with microneedling, gentle peels, and scar revision.',
    icon: 'acne',
    href: '/treatments#acne-scar-care',
  },
  {
    id: 'pigmentation-glow',
    slug: 'pigmentation-glow',
    title: 'Pigmentation & Glow',
    description:
      'Targeted care for melasma, sun spots, and uneven tone without harsh irritation.',
    icon: 'pigmentation',
    href: '/treatments#pigmentation-glow',
  },
  {
    id: 'laser-rejuvenation',
    slug: 'laser-rejuvenation',
    title: 'Laser & Rejuvenation',
    description:
      'USFDA-approved laser toning, hair reduction, and gentle resurfacing matched to your skin tone.',
    icon: 'laser',
    href: '/treatments#laser-rejuvenation',
  },
  {
    id: 'hair-fall-care',
    slug: 'hair-fall-care',
    title: 'Hair Fall & Hair Care',
    description:
      'Trichoscopy scalp checks, PRP/GFC sessions, and nutritional support for thicker hair.',
    icon: 'hair',
    href: '/treatments#hair-fall-care',
  },
  {
    id: 'anti-ageing-care',
    slug: 'anti-ageing-care',
    title: 'Anti-ageing Care',
    description:
      'Natural-looking collagen support, skin boosters, and firming care that respects your features.',
    icon: 'antiageing',
    href: '/treatments#anti-ageing-care',
  },
  {
    id: 'skin-consultation',
    slug: 'skin-consultation',
    title: 'Skin Consultation',
    description:
      'A thorough one-on-one review with Dr. Sethu to understand your skin and simplify your routine.',
    icon: 'consultation',
    href: '/treatments#skin-consultation',
  },
];
