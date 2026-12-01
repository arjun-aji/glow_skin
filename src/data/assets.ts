import type { ImageMetadata } from 'astro';
import heroArchImg from '../../assets/hero1.png';
import logoDarkImg from '../../assets/logodark.png';
import logoGoldImg from '../../assets/logogold.png';
import receptionImg from '../../assets/Screenshot 2026-12-01 at 1.29.09\u202fPM.png';
import loungeImg from '../../assets/Screenshot 2026-12-01 at 1.29.38\u202fPM.png';
import loungeAltImg from '../../assets/Screenshot 2026-12-01 at 1.29.54\u202fPM.png';
import treatmentRoomImg from '../../assets/Screenshot 2026-12-01 at 1.30.18\u202fPM.png';
import doctorConsultImg from '../../assets/Screenshot 2026-12-01 at 1.30.30\u202fPM.png';

export const clinicAssets = {
  heroArch: heroArchImg as ImageMetadata,
  logoDark: logoDarkImg as ImageMetadata,
  logoGold: logoGoldImg as ImageMetadata,
  reception: receptionImg as ImageMetadata,
  lounge: loungeImg as ImageMetadata,
  loungeAlt: loungeAltImg as ImageMetadata,
  treatmentRoom: treatmentRoomImg as ImageMetadata,
  doctorConsult: doctorConsultImg as ImageMetadata,
};
