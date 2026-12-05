import { Metadata } from 'next';
import GuestResourcePage from '@/components/guest/GuestResourcePage';
import { RENTAL_AGREEMENT } from '@/data/guestInfo';

export const metadata: Metadata = {
  title: 'Rental Agreement | La Casa Oaxaca',
  description: 'Terms for nightly stays at La Casa Oaxaca: check-in and check-out, guests, house rules, payment and cancellation.',
};

export default function Page() {
  return <GuestResourcePage page={RENTAL_AGREEMENT} />;
}
