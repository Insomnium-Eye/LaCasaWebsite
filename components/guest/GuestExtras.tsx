'use client';

import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import useUsdToMxn from '@/hooks/useUsdToMxn';
import { Bilingual } from '@/types/blog';
import { formatMxnWithUsd, getDestination, isTour, oneWayPriceMxn, tripPriceMxn } from '@/lib/transportPricing';
import BlogPageShell from '../blog/BlogPageShell';

interface Extra {
  emoji: string;
  title: Bilingual;
  text: Bilingual;
  /** Destination id in lib/transportPricing.ts: shows its live starting price. */
  priceFrom?: string;
  cta: Bilingual;
  href: string;
}

const EXTRAS: Extra[] = [
  {
    emoji: '✈️',
    title: { en: 'Airport pickup or drop-off', es: 'Traslado al aeropuerto' },
    text: { en: 'A private car waiting for you at Oaxaca airport, straight to the door. Book ahead and pay by card.', es: 'Un auto privado esperándote en el aeropuerto de Oaxaca, directo a la puerta. Reserva con anticipación y paga con tarjeta.' },
    priceFrom: 'airport',
    cta: { en: 'Book airport ride', es: 'Reservar traslado' },
    href: '/rides?book=airport',
  },
  {
    emoji: '🗺️',
    title: { en: 'Atzompa + Monte Albán tour', es: 'Tour Atzompa + Monte Albán' },
    text: { en: 'Two Zapotec cities and a lunch stop in about 3 hours, round trip from La Casa.', es: 'Dos ciudades zapotecas y una parada para comer en unas 3 horas, ida y vuelta desde La Casa.' },
    priceFrom: 'atzompa_monte_alban',
    cta: { en: 'Book the tour', es: 'Reservar el tour' },
    href: '/rides?book=atzompa_monte_alban',
  },
  {
    emoji: '💧',
    title: { en: 'Day trips', es: 'Excursiones de un día' },
    text: { en: 'Hierve el Agua, Mitla, Teotitlán del Valle, Llano Grande and more, door to door in a private car.', es: 'Hierve el Agua, Mitla, Teotitlán del Valle, Llano Grande y más, de puerta a puerta en auto privado.' },
    cta: { en: 'See destinations and prices', es: 'Ver destinos y precios' },
    href: '/rides#destinations',
  },
  {
    emoji: '🏖️',
    title: { en: 'Puerto Escondido and the coast', es: 'Puerto Escondido y la costa' },
    text: { en: 'Private transfers to the Pacific coast, and 2-night beach escape packages.', es: 'Traslados privados a la costa del Pacífico y paquetes de playa de 2 noches.' },
    cta: { en: 'See coast rides', es: 'Ver traslados a la costa' },
    href: '/rides',
  },
  {
    emoji: '🧹',
    title: { en: 'Mid-stay cleaning', es: 'Limpieza durante tu estancia' },
    text: { en: 'Fresh linens and a clean unit partway through a longer stay. Request it in your guest portal, or message us.', es: 'Ropa de cama limpia y alojamiento aseado a mitad de una estancia larga. Solicítala en tu portal de huésped o escríbenos.' },
    cta: { en: 'Open guest portal', es: 'Abrir portal de huésped' },
    href: '/portal',
  },
  {
    emoji: '🗓️',
    title: { en: 'Extend your stay', es: 'Extiende tu estancia' },
    text: { en: 'Not ready to leave? Ask to add nights; we\'ll confirm within 24 hours if the calendar allows.', es: '¿Aún no quieres irte? Pide noches extra; te confirmamos en 24 horas si el calendario lo permite.' },
    cta: { en: 'Request more nights', es: 'Pedir más noches' },
    href: '/portal',
  },
  {
    emoji: '🏡',
    title: { en: 'Stay a month or more', es: 'Quédate un mes o más' },
    text: { en: 'Monthly leases from 1 to 12 months at a fixed rate, with better prices for longer terms.', es: 'Arrendamientos mensuales de 1 a 12 meses con tarifa fija y mejores precios para plazos más largos.' },
    cta: { en: 'See monthly rates', es: 'Ver tarifas mensuales' },
    href: '/units',
  },
];

/** /extras: add-ons guests can book (Hospitable's %upsell% link). Ride prices come from lib/transportPricing.ts. */
export default function GuestExtras() {
  const { language } = useLanguage();
  const lang = language === 'es' ? 'es' : 'en';
  const { rate } = useUsdToMxn();

  const startingPrice = (id: string) => {
    const dest = getDestination(id);
    if (!dest) return null;
    const mxn = isTour(dest) ? tripPriceMxn(dest, true, 1) : oneWayPriceMxn(dest, 1);
    return formatMxnWithUsd(mxn, language, rate);
  };

  return (
    <BlogPageShell wide>
      <header className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-garden">{lang === 'es' ? 'Extras' : 'Extras'}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-900">
          {lang === 'es' ? 'Haz más fácil tu estancia' : 'Make your stay even easier'}
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          {lang === 'es'
            ? 'Traslados, tours y servicios que puedes reservar antes o durante tu estancia. Los traslados se pagan en línea con tarjeta.'
            : 'Rides, tours and services you can book before or during your stay. Rides are paid online by card.'}
        </p>
      </header>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {EXTRAS.map((extra) => {
          const price = extra.priceFrom ? startingPrice(extra.priceFrom) : null;
          return (
            <article key={extra.title.en} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="text-3xl" aria-hidden="true">{extra.emoji}</span>
              <h2 className="mt-3 text-xl font-semibold text-slate-900">{extra.title[lang]}</h2>
              <p className="mt-2 flex-1 leading-7 text-slate-600">{extra.text[lang]}</p>
              {price && (
                <p className="mt-4 text-sm text-slate-500">
                  {lang === 'es' ? 'Desde ' : 'From '}
                  <span className="font-semibold text-garden">{price}</span>
                  {lang === 'es' ? ' (1–2 personas)' : ' (1–2 people)'}
                </p>
              )}
              <Link
                href={extra.href}
                className="mt-4 inline-flex items-center justify-center rounded-full bg-garden px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3c5a35]"
              >
                {extra.cta[lang]} →
              </Link>
            </article>
          );
        })}
      </div>
    </BlogPageShell>
  );
}
