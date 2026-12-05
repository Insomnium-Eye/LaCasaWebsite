'use client';

import { useMemo, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { getAllPosts, searchPosts } from '@/lib/blog';
import BlogPostCard from './BlogPostCard';
import BlogArchive from './BlogArchive';

/** /blog: search and the archive on the left; the newest post featured, then the rest (or search results). */
export default function BlogIndex() {
  const { language } = useLanguage();
  const es = language === 'es';
  const [query, setQuery] = useState('');
  const searching = query.trim().length > 0;
  const posts = useMemo(() => (searching ? searchPosts(query) : getAllPosts()), [query, searching]);
  const hasPosts = getAllPosts().length > 0;

  return (
    <>
      <header className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-garden">Blog</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-900">
          {es ? 'Historias desde Oaxaca' : 'Stories from Oaxaca'}
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          {es
            ? 'Cada semana compartimos un lugar, un paseo o un rincón de Oaxaca que nos gusta, con fotos propias.'
            : 'Each week we share a place, a walk or a corner of Oaxaca we love, with our own photos.'}
        </p>
      </header>

      {!hasPosts ? (
        <p className="mt-10 text-slate-500">{es ? 'Pronto habrá publicaciones.' : 'Posts are coming soon.'}</p>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[17rem_1fr]">
          <aside className="space-y-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
            <div role="search">
              <label htmlFor="blog-search" className="sr-only">{es ? 'Buscar en el blog' : 'Search the blog'}</label>
              <div className="relative">
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400">
                  <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z" clipRule="evenodd" />
                </svg>
                <input
                  id="blog-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={es ? 'Buscar publicaciones…' : 'Search posts…'}
                  className="w-full rounded-full border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-garden focus:ring-2 focus:ring-garden/20"
                />
              </div>
            </div>
            <BlogArchive />
          </aside>

          <div className="space-y-6">
            {searching ? (
              <>
                <p className="text-sm text-slate-500" aria-live="polite">
                  {posts.length === 0
                    ? es ? `No hay publicaciones con «${query.trim()}».` : `No posts match "${query.trim()}".`
                    : es
                      ? `${posts.length} ${posts.length === 1 ? 'publicación' : 'publicaciones'} con «${query.trim()}»`
                      : `${posts.length} ${posts.length === 1 ? 'post matches' : 'posts match'} "${query.trim()}"`}
                </p>
                {posts.map((post) => <BlogPostCard key={post.slug} post={post} />)}
              </>
            ) : (
              posts.map((post, i) => (
                <BlogPostCard key={post.slug} post={post} eyebrow={i === 0 ? (es ? 'Lo más reciente' : 'Latest') : undefined} />
              ))
            )}
          </div>
        </div>
      )}
    </>
  );
}
