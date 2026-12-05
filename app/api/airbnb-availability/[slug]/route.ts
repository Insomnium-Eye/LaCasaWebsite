import { NextResponse } from 'next/server';

const ICAL_ENV: Record<string, string> = {
  'bungalow-1': 'AIRBNB_ICAL_BUNGALOW_1',
  'bungalow-2': 'AIRBNB_ICAL_BUNGALOW_2',
  'main-bedroom': 'AIRBNB_ICAL_MAIN_BEDROOM',
};

function parseIcalDate(str: string): Date {
  const s = str.replace(/[TZ]/g, '').trim();
  return new Date(Date.UTC(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8)));
}

function parseIcal(text: string): { start: Date; end: Date }[] {
  const unfolded = text.replace(/\r\n[ \t]/g, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const events: { start: Date; end: Date }[] = [];
  let inEvent = false, start: Date | null = null, end: Date | null = null;

  for (const line of unfolded.split('\n')) {
    const t = line.trim();
    if (t === 'BEGIN:VEVENT') { inEvent = true; start = null; end = null; }
    else if (t === 'END:VEVENT') { if (inEvent && start && end) events.push({ start, end }); inEvent = false; }
    else if (inEvent) {
      if (t.startsWith('DTSTART')) start = parseIcalDate(t.split(':').slice(1).join(':'));
      else if (t.startsWith('DTEND')) end = parseIcalDate(t.split(':').slice(1).join(':'));
    }
  }
  return events;
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * 864e5);
}

const isoDay = (date: Date) => date.toISOString().slice(0, 10);

/**
 * Airbnb only exports 12 months of calendar, and marks the days at the edge of
 * that window "Not available". Those aren't bookings: ignore blocks that start
 * this far ahead, or every 12-month lease would look unavailable until next year.
 */
const CALENDAR_HORIZON_DAYS = 360;

/**
 * The first date from which `minDays` consecutive days are free: 'now', a
 * YYYY-MM-DD date, or null if there's none. Candidates are today and the end
 * of each block (the next moment the unit opens up).
 */
function firstAvailable(events: { start: Date; end: Date }[], minDays: number, today: Date): string | null {
  const candidates = [today, ...events.map(e => e.end)]
    .filter(d => d >= today)
    .sort((a, b) => a.getTime() - b.getTime());

  for (const from of candidates) {
    const to = addDays(from, minDays);
    const blocked = events.some(e => e.start < to && e.end > from);
    if (!blocked) {
      return from <= today ? 'now' : isoDay(from);
    }
  }

  return null;
}

function computeAvailability(events: { start: Date; end: Date }[]) {
  const now = new Date();
  const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  // Only blocks that matter: not over yet, and not the edge of Airbnb's 12-month window.
  const horizon = addDays(today, CALENDAR_HORIZON_DAYS);
  const future = events.filter(e => e.end > today && e.start < horizon);

  return {
    nightly:     firstAvailable(future, 1,   today),
    oneToThree:  firstAvailable(future, 30,  today),
    threeToSix:  firstAvailable(future, 90,  today),
    sixToTwelve: firstAvailable(future, 180, today),
    annual:      firstAvailable(future, 365, today),
  };
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const envKey = ICAL_ENV[slug];
  const icalUrl = envKey ? process.env[envKey] : undefined;

  if (!icalUrl) {
    return NextResponse.json({
      nightly: null, oneToThree: null, threeToSix: null, sixToTwelve: null, annual: null, configured: false,
    });
  }

  try {
    const res = await fetch(icalUrl, { next: { revalidate: 3600 } });
    if (!res.ok) return NextResponse.json({ error: 'Calendar fetch failed' }, { status: 502 });
    return NextResponse.json(computeAvailability(parseIcal(await res.text())));
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
