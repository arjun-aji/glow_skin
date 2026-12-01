export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export const stepsEyebrow = 'How It Works';
export const stepsHeading = 'Your glow in three simple steps';

export const steps: readonly StepItem[] = [
  {
    number: '01',
    title: 'Book Online',
    description:
      'Choose a convenient consultation slot online or reach our care desk via WhatsApp in under a minute.',
  },
  {
    number: '02',
    title: 'Consult',
    description:
      'Meet Dr. Sethu in a calm, private setting for an in-depth skin or hair evaluation and honest guidance.',
  },
  {
    number: '03',
    title: 'Glow',
    description:
      'Follow a personalized, stepped care plan combining in-clinic treatments and simple daily rituals.',
  },
];
