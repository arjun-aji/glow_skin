import type { ImageMetadata } from 'astro';
import { clinicAssets } from './assets';

export interface GallerySpaceItem {
  id: string;
  label: string;
  image: ImageMetadata;
  alt: string;
  objectPosition?: string;
}

export const galleryEyebrow = 'Our Clinic';
export const galleryHeading = 'A calm space designed for you';

export const gallerySpaces: readonly GallerySpaceItem[] = [
  {
    id: 'reception',
    label: 'Reception',
    image: clinicAssets.reception,
    alt: "Warm curved reception desk inside Dr Sethu's Glow Skin Clinic with arched doorway and soft neutral plaster walls",
    objectPosition: '56% 52%',
  },
  {
    id: 'treatment-room',
    label: 'Treatment Room',
    image: clinicAssets.treatmentRoom,
    alt: 'Private dermatology treatment suite featuring a plush cream treatment bed, backlit arched shelving, and clinical laser device',
    objectPosition: '52% 55%',
  },
  {
    id: 'lounge',
    label: 'Lounge',
    image: clinicAssets.lounge,
    alt: 'Serene patient waiting lounge with curved bouclé sofa, sculptural warm lighting, and indoor greenery',
    objectPosition: '46% 58%',
  },
];
