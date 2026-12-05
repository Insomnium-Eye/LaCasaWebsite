import { Metadata } from 'next';
import GuestResourcePage from '@/components/guest/GuestResourcePage';
import { GUIDEBOOK } from '@/data/guestInfo';

export const metadata: Metadata = {
  title: 'Guest Guidebook | La Casa Oaxaca',
  description: 'Arrival, check-in, Wi-Fi, house rules, things to do and check-out for your stay at La Casa Oaxaca.',
};

export default function Page() {
  return <GuestResourcePage page={GUIDEBOOK} />;
}
