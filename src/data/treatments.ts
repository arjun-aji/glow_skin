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
      'Medical acne control paired with microneedling, peels, and resurfacing to smooth texture and fade marks.',
    icon: 'acne',
    href: '/treatments#acne-scar-care',
  },
  {
    id: 'pigmentation-glow',
    slug: 'pigmentation-glow',
    title: 'Pigmentation & Glow',
    description:
      'Precision protocols for melasma, sun spots, and uneven tone that brighten safely without sensitizing skin.',
    icon: 'pigmentation',
    href: '/treatments#pigmentation-glow',
  },
  {
    id: 'laser-rejuvenation',
    slug: 'laser-rejuvenation',
    title: 'Laser & Rejuvenation',
    description:
      'USFDA-approved laser toning, hair reduction, and gentle skin renewal tailored to your phototype.',
    icon: 'laser',
    href: '/treatments#laser-rejuvenation',
  },
  {
    id: 'hair-fall-care',
    slug: 'hair-fall-care',
    title: 'Hair Fall & Hair Care',
    description:
      'Trichoscopy-guided scalp plans, PRP/GFC therapy, and nutritional support for fuller, healthier growth.',
    icon: 'hair',
    href: '/treatments#hair-fall-care',
  },
  {
    id: 'anti-ageing-care',
    slug: 'anti-ageing-care',
    title: 'Anti-ageing Care',
    description:
      'Subtle collagen banking, skin boosters, and lifting treatments that preserve natural expression.',
    icon: 'antiageing',
    href: '/treatments#anti-ageing-care',
  },
  {
    id: 'skin-consultation',
    slug: 'skin-consultation',
    title: 'Skin Consultation',
    description:
      'Comprehensive one-on-one evaluation with Dr. Sethu to decode your skin and build a clear routine.',
    icon: 'consultation',
    href: '/treatments#skin-consultation',
  },
];
