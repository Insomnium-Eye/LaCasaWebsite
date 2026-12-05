import { Metadata } from 'next';
import GuestExtras from '@/components/guest/GuestExtras';

export const metadata: Metadata = {
  title: 'Extras | La Casa Oaxaca',
  description: 'Airport pickup, the Atzompa + Monte Albán tour, day trips, mid-stay cleaning and longer stays at La Casa Oaxaca.',
};

export default function Page() {
  return <GuestExtras />;
}
