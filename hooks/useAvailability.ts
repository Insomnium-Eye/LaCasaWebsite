'use client';

import { useEffect, useState } from 'react';

/** For each stay length: 'now', the first free date (YYYY-MM-DD), or null if unknown / none. */
export type Availability = {
  nightly: string | null;
  oneToThree: string | null;
  threeToSix: string | null;
  sixToTwelve: string | null;
  annual: string | null;
};

/** "Available now" / "Available Feb 15" (year added when it isn't this year), in English or Spanish. */
export function availabilityLabel(value: string | null, language: string): { text: string; now: boolean } | null {
  if (!value) return null;
  const es = language === 'es';
  if (value === 'now') return { text: es ? 'Disponible ahora' : 'Available now', now: true };
  const date = new Date(`${value}T12:00:00Z`);
  const sameYear = date.getUTCFullYear() === new Date().getUTCFullYear();
  const day = date.toLocaleDateString(es ? 'es-MX' : 'en-US', {
    month: 'short', day: 'numeric', ...(sameYear ? {} : { year: 'numeric' }), timeZone: 'UTC',
  });
  return { text: es ? `Disponible desde ${day}` : `Available ${day}`, now: false };
}

const cache: Record<string, { data: Availability; ts: number }> = {};
const CACHE_TTL = 60 * 60 * 1000;

export default function useAvailability(slug: string) {
  const getInitial = () => {
    if (!slug) return null;
    const cached = cache[slug];
    return cached && Date.now() - cached.ts < CACHE_TTL ? cached.data : null;
  };
  const [availability, setAvailability] = useState<Availability | null>(getInitial);
  const [loading, setLoading] = useState(() => !getInitial());

  useEffect(() => {
    if (!slug) return;
    const cached = cache[slug];
    if (cached && Date.now() - cached.ts < CACHE_TTL) {
      setAvailability(cached.data);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);

    fetch(`/api/airbnb-availability/${slug}`)
      .then(r => r.json())
      .then((d: Availability | null) => {
        if (cancelled || !d || 'error' in d) return;
        cache[slug] = { data: d, ts: Date.now() };
        setAvailability(d);
      })
      .catch(() => {
        if (!cancelled) setAvailability({
          nightly: null, oneToThree: null, threeToSix: null, sixToTwelve: null, annual: null,
        });
      })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [slug]);

  return { availability, loading };
}
