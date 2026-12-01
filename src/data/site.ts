/**
 * Central site configuration and placeholder clinic details.
 * Replace placeholder values (marked with [PLACEHOLDER]) before production launch.
 */

export interface NavItem {
  label: string;
  href: string;
  isActiveMatch?: string;
}

export interface SiteConfig {
  clinicName: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  eyebrow: string;
  hero: {
    headlineStart: string;
    headlineAccent: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    chips: readonly string[];
    floatingCard: {
      title: string;
      subtitle: string;
    };
  };
  doctor: {
    eyebrow: string;
    headingStart: string;
    headingAccent: string;
    headingEnd: string;
    bio: string;
    highlights: readonly string[];
    ctaLabel: string;
    ctaHref: string;
  };
  cta: {
    eyebrow: string;
    headingStart: string;
    headingAccent: string;
    headingEnd: string;
    description: string;
    primaryButton: { label: string; href: string };
    whatsappButton: { label: string; href: string };
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappHref: string;
    email: string;
    addressLine1: string;
    addressLine2: string;
    hours: string;
    appointmentNote: string;
  };
  nav: readonly NavItem[];
  footerExplore: readonly NavItem[];
  copyright: string;
}

export const siteConfig: SiteConfig = {
  clinicName: "Dr Sethu's Glow Skin Clinic",
  shortName: 'Glow Skin',
  tagline: 'Skin | Hair | Wellness',
  description:
    "Clinical dermatology, trichology, and holistic skin wellness at Dr Sethu's Glow Skin Clinic. Evidence-based treatments in a calm, welcoming sanctuary.",
  url: 'https://glowskinclinic.example', // [PLACEHOLDER] Production domain
  eyebrow: "Dr Sethu's Glow Skin Clinic",

  hero: {
    headlineStart: 'Find Your',
    headlineAccent: 'Glow.',
    description:
      'Thoughtful, doctor-led skin, hair, and wellness care in a calm sanctuary—combining clinical precision with a restorative experience.',
    primaryCta: {
      label: 'Book Consultation',
      href: '/#book',
    },
    secondaryCta: {
      label: 'Explore Treatments',
      href: '/#treatments',
    },
    chips: ['Skin', 'Hair', 'Wellness'],
    floatingCard: {
      title: '[PLACEHOLDER] Consultation Hours',
      subtitle: 'Mon – Sat · 10:00 AM – 7:00 PM',
    },
  },

  doctor: {
    eyebrow: 'Meet Your Doctor',
    headingStart: 'Dr. Sethu and the',
    headingAccent: 'Glow',
    headingEnd: 'team',
    bio: '[PLACEHOLDER] Led by Dr. Sethu (MBBS, MD Dermatology), our clinic takes an unhurried, diagnostic-first approach—listening closely to your concerns before crafting a gentle, evidence-backed plan.',
    highlights: [
      '[PLACEHOLDER] Board-certified dermatologist & trichology specialist',
      '[PLACEHOLDER] Evidence-based protocols tailored to your skin biology',
      '[PLACEHOLDER] Private, unhurried one-on-one consultations',
    ],
    ctaLabel: 'Book with Dr. Sethu',
    ctaHref: '/#book',
  },

  cta: {
    eyebrow: 'Begin Your Journey',
    headingStart: 'Ready to',
    headingAccent: 'find',
    headingEnd: 'your glow?',
    description:
      '[PLACEHOLDER] Schedule a one-on-one skin or hair consultation with Dr. Sethu, or message our front desk directly for available slots.',
    primaryButton: {
      label: 'Book Appointment',
      href: '/contact',
    },
    whatsappButton: {
      label: 'WhatsApp Us',
      href: 'https://wa.me/910000000000', // [PLACEHOLDER] Clinic WhatsApp number
    },
  },

  contact: {
    phoneDisplay: '+91 98765 43210', // [PLACEHOLDER]
    phoneHref: 'tel:+919876543210', // [PLACEHOLDER]
    whatsappHref: 'https://wa.me/919876543210', // [PLACEHOLDER]
    email: 'care@glowskinclinic.example', // [PLACEHOLDER]
    addressLine1: '[PLACEHOLDER] 24 Wellness Avenue, Suite 2B',
    addressLine2: '[PLACEHOLDER] Kochi, Kerala 682001',
    hours: '[PLACEHOLDER] Mon – Sat: 10:00 AM – 7:00 PM',
    appointmentNote: 'By appointment only',
  },

  nav: [
    { label: 'Home', href: '/', isActiveMatch: '/' },
    { label: 'About', href: '/about', isActiveMatch: '/about' },
    { label: 'Treatments', href: '/treatments', isActiveMatch: '/treatments' },
    { label: 'Gallery', href: '/gallery', isActiveMatch: '/gallery' },
    { label: 'Doctor', href: '/#doctor' },
    { label: 'Contact', href: '/contact', isActiveMatch: '/contact' },
  ],

  footerExplore: [
    { label: 'Home', href: '/' },
    { label: 'About Clinic', href: '/about' },
    { label: 'Our Spaces', href: '/gallery' },
    { label: 'Meet Dr. Sethu', href: '/#doctor' },
    { label: 'Contact & Booking', href: '/contact' },
  ],

  copyright: "© 2026 Dr Sethu's Glow Skin Clinic. All rights reserved.",
};
