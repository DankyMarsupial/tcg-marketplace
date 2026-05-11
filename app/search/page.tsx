"use client";

export const dynamic = 'force-dynamic';

import Link from 'next/link';
import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useScryfallSearch } from '../../src/tcg_market/useScryfallSearch';

export default function SearchPage() {
  const [q, setQ] = useState('');
  React.useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      setQ(p.get('q') || '');
    } catch (e) {
      setQ('');
    }
  }, []);
  const { data, loading, error } = useScryfallSearch(q);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="w-full sticky top-0 z-30 bg-opacity-90 backdrop-blur-sm">
        <header className="w-full bg-gray-100/95 border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-6 py-6 flex items-center">
            <h1 className="text-2xl font-bold text-gray-800">TCG Marketplace</h1>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget as HTMLFormElement;
                const q = (form.q as HTMLInputElement)?.value || '';
                if (q.trim()) {
                  (window as any).location.assign(`/search?q=${encodeURIComponent(q)}`);
                }
              }}
              className="ml-auto flex items-center"
              role="search"
              aria-label="Site search"
            >
              <label htmlFor="header-search" className="sr-only">
                Search cards, sets, or players
              </label>
              <div className="relative">
                <input
                  id="header-search"
                  name="q"
                  type="text"
                  placeholder="search for a local card shop"
                  defaultValue={q}
                  className="pl-3 pr-10 py-2 rounded-md w-64 sm:w-80 md:w-96 border border-gray-300 bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="absolute right-1 top-1/2 -translate-y-1/2 p-2 rounded-md bg-gray-200 hover:bg-gray-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1 0 6.75 6.75a7.5 7.5 0 0 0 9.9 9.9z" />
                  </svg>
                </button>
              </div>
            </form>

            <div className="ml-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-300 rounded-md flex items-center justify-center overflow-hidden">
                <img src="/profile_icon.png" alt="Profile" className="w-8 h-8" />
              </div>
              <Link href="/signin" className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300">
                Sign in
              </Link>
            </div>
          </div>
        </header>

        <nav className="w-full bg-gray-100/95 border-t border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-6 py-3 flex gap-6 text-sm text-gray-700">
      {['/', '/browse', '/collections', '/about'].map((href, i) => {
              const labels = ['Home', 'Browse', 'Collections', 'About'];
              const pathname = usePathname();
              const isActive = pathname === href;
              return (
        <Link key={href} href={href} className={`hover:text-gray-900 ${isActive ? 'text-gray-900 font-semibold' : ''}`}>
                  {labels[i]}
                </Link>
              );
            })}
      <span className="ml-auto text-xs text-gray-700">Sample nav (non-functional)</span>
          </div>
        </nav>
      </div>

      <div className="max-w-6xl mx-auto p-8">
  <h1 className="text-2xl font-bold mb-4">Search results for "{q}"</h1>

        {loading && <p>Loading...</p>}
        {error && <p className="text-red-600">Error: {String(error)}</p>}

        {!loading && data && data.data && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {data.data.map((card: any) => (
              <a
                key={card.id}
                href={card.scryfall_uri || card.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white rounded-lg shadow p-4 transform transition-transform duration-200 ease-out hover:scale-105 hover:shadow-2xl hover:z-10 focus:outline-none focus:ring-4 focus:ring-gray-200"
                aria-label={`View ${card.name} on Scryfall`}
              >
                <div className="h-48 flex items-center justify-center">
                  <img
                    src={card.image_uris?.normal || card.image_uris?.small || '/file.svg'}
                    alt={card.name}
                    className="max-h-full object-contain"
                  />
                </div>
                <div className="mt-3">
                  <h3 className="text-lg font-semibold">{card.name}</h3>
                  <p className="text-sm text-gray-700">{card.set_name}</p>
                </div>
              </a>
            ))}
          </div>
        )}

        {data && data.object === 'error' && (
          <p className="text-red-600">Scryfall error: {data.details || 'No results'}</p>
        )}

        {data && data.data && data.data.length === 0 && (
          <p>No results</p>
        )}
      </div>
    </div>
  );
}
