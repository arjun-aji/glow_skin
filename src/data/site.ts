/**
 * Central site configuration and clinic details.
 * Fields marked with "// Placeholder" contain sample values — replace before launch.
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
    "Doctor-led dermatology, hair care, and skin wellness at Dr Sethu's Glow Skin Clinic. Calm, private consultations tailored to your skin.",
  url: 'https://glowskinclinic.example', // Placeholder: production domain
  eyebrow: "Dr Sethu's Glow Skin Clinic",

  hero: {
    headlineStart: 'Find Your',
    headlineAccent: 'Glow.',
    description:
      'Doctor-led dermatology, hair care, and skin wellness in a quiet, unhurried setting designed around real results.',
    primaryCta: {
      label: 'Book Consultation',
      href: '/contact',
    },
    secondaryCta: {
      label: 'Explore Treatments',
      href: '/#treatments',
    },
    chips: ['Skin', 'Hair', 'Wellness'],
    floatingCard: {
      title: 'Clinic Hours', // Placeholder
      subtitle: 'Mon – Sat · 10 AM – 7 PM', // Placeholder
    },
  },

  doctor: {
    eyebrow: 'Meet Your Doctor',
    headingStart: 'Dr. Sethu and the',
    headingAccent: 'Glow',
    headingEnd: 'team',
    // Placeholder bio — replace with Dr. Sethu's exact credentials and story
    bio: 'Led by Dr. Sethu (MBBS, MD Dermatology), every visit starts with listening carefully and examining your skin properly before recommending a simple, steady plan.',
    highlights: [
      'Board-certified dermatologist & trichologist', // Placeholder
      'Clear plans tailored to Indian skin & climate', // Placeholder
      'Private, unhurried one-on-one consultations',
    ],
    ctaLabel: 'Book with Dr. Sethu',
    ctaHref: '/contact',
  },

  cta: {
    eyebrow: 'Begin Your Journey',
    headingStart: 'Ready to',
    headingAccent: 'find',
    headingEnd: 'your glow?',
    description:
      'Schedule a consultation with Dr. Sethu or message our front desk on WhatsApp to check available appointment times.',
    primaryButton: {
      label: 'Book Appointment',
      href: '/contact',
    },
    whatsappButton: {
      label: 'WhatsApp Us',
      href: 'https://wa.me/919876543210', // Placeholder: clinic WhatsApp URL
    },
  },

  contact: {
    phoneDisplay: '+91 98765 43210', // Placeholder
    phoneHref: 'tel:+919876543210', // Placeholder
    whatsappHref: 'https://wa.me/919876543210', // Placeholder
    email: 'care@glowskinclinic.example', // Placeholder
    addressLine1: '24 Wellness Avenue, Suite 2B', // Placeholder
    addressLine2: 'Kochi, Kerala 682001', // Placeholder
    hours: 'Mon – Sat: 10:00 AM – 7:00 PM', // Placeholder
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
