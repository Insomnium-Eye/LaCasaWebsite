'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { GuestPage } from '@/data/guestInfo';
import { formatPostDate } from '@/lib/blog';
import InlineText from '../blog/InlineText';
import BlogPageShell from '../blog/BlogPageShell';

/**
 * A guest information page (guidebook, rental agreement) from data/guestInfo.ts:
 * heading, table of contents, then each section. Light reading layout.
 */
export default function GuestResourcePage({ page }: { page: GuestPage }) {
  const { language } = useLanguage();
  const lang = language === 'es' ? 'es' : 'en';

  return (
    <BlogPageShell>
      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-garden">{page.eyebrow[lang]}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-900">{page.title[lang]}</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">{page.intro[lang]}</p>
        <p className="mt-3 text-sm text-slate-400">
          {lang === 'es' ? 'Última actualización: ' : 'Last updated: '}
          <time dateTime={page.updated}>{formatPostDate(page.updated, lang)}</time>
        </p>
      </header>

      <nav aria-label={lang === 'es' ? 'Contenido' : 'Contents'} className="mt-8 rounded-3xl border border-slate-200 bg-white p-5">
        <p className="text-sm font-semibold text-slate-900">{lang === 'es' ? 'Contenido' : 'Contents'}</p>
        <ol className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
          {page.sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="text-slate-600 hover:text-garden">{section.heading[lang]}</a>
            </li>
          ))}
        </ol>
      </nav>

      {page.sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-24">
          <h2 className="mt-10 text-2xl font-semibold text-slate-900">{section.heading[lang]}</h2>
          {section.blocks.map((block, i) =>
            block.type === 'paragraph' ? (
              <p key={i} className="mt-4 leading-8 text-slate-700"><InlineText text={block.text[lang]} /></p>
            ) : (
              <ul key={i} className="mt-4 list-disc space-y-3 pl-6 leading-8 text-slate-700 marker:text-garden">
                {block.items.map((item, j) => <li key={j}><InlineText text={item[lang]} /></li>)}
              </ul>
            ),
          )}
        </section>
      ))}
    </BlogPageShell>
  );
}
