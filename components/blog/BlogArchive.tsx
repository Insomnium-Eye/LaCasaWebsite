'use client';

import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { formatArchiveMonth, formatPostDate, getArchive } from '@/lib/blog';

/**
 * Every post in collapsible year → month sections (years newest first, months
 * in calendar order). The newest year and month start open; the rest open on click.
 */
export default function BlogArchive() {
  const { language } = useLanguage();
  const lang = language === 'es' ? 'es' : 'en';
  const archive = getArchive();
  const newestMonth = archive[0]?.months[0]?.key;

  return (
    <nav aria-label={lang === 'es' ? 'Archivo' : 'Archive'} className="rounded-3xl border border-slate-200 bg-white p-5">
      <h2 className="text-lg font-semibold text-slate-900">{lang === 'es' ? 'Archivo' : 'Archive'}</h2>
      <div className="mt-3 space-y-1">
        {archive.map((year, yi) => (
          <details key={year.year} open={yi === 0} className="group/year">
            <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-2 py-1.5 text-sm font-bold text-slate-900 hover:bg-slate-100">
              {year.year}
              <Chevron className="group-open/year:rotate-90" />
            </summary>
            <div className="ml-2 border-l border-slate-200 pl-2">
              {[...year.months].reverse().map((month) => (
                <details key={month.key} open={month.key === newestMonth} className="group/month">
                  <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-2 py-1.5 text-sm font-semibold capitalize text-slate-700 hover:bg-slate-100">
                    <span>
                      {formatArchiveMonth(month.key, lang).replace(/ de \d{4}$| \d{4}$/, '')}
                      <span className="ml-1.5 font-normal text-slate-400">({month.posts.length})</span>
                    </span>
                    <Chevron className="group-open/month:rotate-90" />
                  </summary>
                  <ul className="mb-2 ml-2 mt-1 space-y-2 border-l border-slate-200 pl-3">
                    {month.posts.map((post) => (
                      <li key={post.slug}>
                        <Link href={`/blog/${post.slug}`} className="block text-sm leading-snug text-slate-700 hover:text-garden">
                          {post.title[lang]}
                          <time dateTime={post.date} className="block text-xs text-slate-400">{formatPostDate(post.date, lang)}</time>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </details>
        ))}
      </div>
    </nav>
  );
}

function Chevron({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${className}`}>
      <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 0 1 .02-1.06L11.168 10 7.23 6.29a.75.75 0 1 1 1.04-1.08l4.5 4.25a.75.75 0 0 1 0 1.08l-4.5 4.25a.75.75 0 0 1-1.06-.02Z" clipRule="evenodd" />
    </svg>
  );
}
