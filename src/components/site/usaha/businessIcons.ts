import type { BusinessSlug } from '@/data/site/usaha';
import {
  UsahaBengkelIcon, UsahaGymIcon, UsahaKafeIcon, UsahaLapanganIcon, UsahaLaundryIcon, UsahaRenangIcon,
  UsahaRentalMobilIcon, UsahaRentalPsIcon, UsahaRestoIcon, UsahaSalonIcon, UsahaTokoIcon, UsahaWarungIcon, type Icon,
} from '@/components/site/icons';

/** Ikon tiap jenis usaha. Sumber gambarnya di `scripts/icons/icons.json`. */
export const businessIcons: Record<BusinessSlug, Icon> = {
  kafe: UsahaKafeIcon,
  resto: UsahaRestoIcon,
  toko: UsahaTokoIcon,
  warung: UsahaWarungIcon,
  gym: UsahaGymIcon,
  renang: UsahaRenangIcon,
  'rental-ps': UsahaRentalPsIcon,
  'rental-mobil': UsahaRentalMobilIcon,
  laundry: UsahaLaundryIcon,
  salon: UsahaSalonIcon,
  bengkel: UsahaBengkelIcon,
  lapangan: UsahaLapanganIcon,
};
