'use client';

import { useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { formatPostDate } from '@/lib/blog';
import { BlogBlock, BlogImage, BlogPost } from '@/types/blog';
import InlineText, { isSafeHref } from './InlineText';
import BlogPostNav from './BlogPostNav';
import GalleryModal from '../GalleryModal';

type Lang = 'en' | 'es';

export function BlogFigure({ image, lang, priority = false }: { image: BlogImage; lang: Lang; priority?: boolean }) {
  const portrait = image.height > image.width;
  return (
    <figure className="my-8">
      <img
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt[lang]}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`rounded-2xl bg-slate-200 ${portrait ? 'mx-auto h-auto max-h-[75vh] w-auto' : 'h-auto w-full'}`}
      />
      <figcaption className="mt-2 text-center text-sm italic text-slate-500">{image.caption[lang]}</figcaption>
    </figure>
  );
}

function Block({ block, lang }: { block: BlogBlock; lang: Lang }) {
  switch (block.type) {
    case 'heading':
      return <h2 className="mt-10 text-2xl font-semibold text-slate-900">{block.text[lang]}</h2>;
    case 'paragraph':
      return <p className="mt-4 leading-8 text-slate-700"><InlineText text={block.text[lang]} /></p>;
    case 'list':
      return (
        <ul className="mt-4 list-disc space-y-3 pl-6 leading-8 text-slate-700 marker:text-garden">
          {block.items.map((item, i) => <li key={i}><InlineText text={item[lang]} /></li>)}
        </ul>
      );
    case 'image':
      return <BlogFigure image={block.image} lang={lang} />;
    case 'cta':
      return (
        <aside className="mt-12 rounded-3xl border border-garden/30 bg-[#f0f4f1] p-6 text-center sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">{block.heading[lang]}</h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-700">{block.text[lang]}</p>
          {isSafeHref(block.href) && (
            <Link
              href={block.href}
              className="mt-5 inline-flex items-center justify-center rounded-full bg-garden px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#3c5a35]"
            >
              {block.label[lang]} →
            </Link>
          )}
        </aside>
      );
  }
}

/**
 * A full blog post: date, title, intro, hero photo, body and previous/next
 * links. Used by the post page and the home page pop-up. Light theme, so
 * place it on a light background.
 */
export default function BlogPostContent({ post, titleAs: Title = 'h1' }: { post: BlogPost; titleAs?: 'h1' | 'h2' }) {
  const { language } = useLanguage();
  const lang: Lang = language === 'es' ? 'es' : 'en';
  const [galleryOpen, setGalleryOpen] = useState(false);
  const photos = post.gallery ?? [];

  const galleryButton = photos.length > 0 && (
    <button
      type="button"
      onClick={() => setGalleryOpen(true)}
      className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-garden hover:text-garden"
    >
      <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path fillRule="evenodd" d="M1 5.25A2.25 2.25 0 0 1 3.25 3h13.5A2.25 2.25 0 0 1 19 5.25v9.5A2.25 2.25 0 0 1 16.75 17H3.25A2.25 2.25 0 0 1 1 14.75v-9.5Zm1.5 5.81v3.69c0 .414.336.75.75.75h13.5a.75.75 0 0 0 .75-.75v-2.69l-2.22-2.219a.75.75 0 0 0-1.06 0l-1.91 1.909.47.47a.75.75 0 1 1-1.06 1.06L6.53 8.091a.75.75 0 0 0-1.06 0l-2.97 2.97ZM12 7a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" clipRule="evenodd" />
      </svg>
      {lang === 'es' ? `Ver las ${photos.length} fotos` : `View all ${photos.length} photos`}
    </button>
  );

  return (
    <article className="text-slate-800">
      <header>
        <time dateTime={post.date} className="text-sm font-semibold uppercase tracking-[0.15em] text-terracotta">
          {formatPostDate(post.date, lang)}
        </time>
        <Title className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">{post.title[lang]}</Title>
        <p className="mt-5 text-lg leading-8 text-slate-700">{post.intro[lang]}</p>
      </header>
      <BlogFigure image={post.hero} lang={lang} priority />
      {galleryButton && <div className="-mt-4 mb-6 flex justify-center">{galleryButton}</div>}
      {post.blocks.map((block, i) => <Block key={i} block={block} lang={lang} />)}
      {galleryButton && <div className="mt-10 flex justify-center">{galleryButton}</div>}
      <BlogPostNav slug={post.slug} />
      {/* On <body>, so it covers the page even inside the home page's blog pop-up. Only this post's photos, no filters. */}
      {galleryOpen && createPortal(<GalleryModal images={photos} onClose={() => setGalleryOpen(false)} />, document.body)}
    </article>
  );
}
