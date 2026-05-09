"use client";

import Link from 'next/link';
import { useState, useRef, useEffect } from "react";
import { usePathname } from 'next/navigation';

// Use the MTG image as the default page background and render three cards

export default function Home() {
  const [bg, setBg] = useState("/card_shop.jpg");
  const [overlayBg, setOverlayBg] = useState("");
  const [overlayOpacity, setOverlayOpacity] = useState(0);
  const overlayTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (overlayTimeoutRef.current) {
        clearTimeout(overlayTimeoutRef.current);
      }
    };
  }, []);

  const swapBg = (newBg: string) => {
    if (!newBg || newBg === bg) return;
    // clear any existing pending swap
    if (overlayTimeoutRef.current) {
      clearTimeout(overlayTimeoutRef.current);
      overlayTimeoutRef.current = null;
    }
    setOverlayBg(newBg);
    // fade overlay in
    setOverlayOpacity(1);
    // after transition, replace base bg then fade overlay out
    overlayTimeoutRef.current = window.setTimeout(() => {
      setBg(newBg);
      setOverlayOpacity(0);
      overlayTimeoutRef.current = null;
    }, 500); // matches CSS transition duration
  };

  return (
    <div
      className="min-h-screen flex flex-col text-black relative"
      style={{
        backgroundImage: `url('${bg}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* overlay layer used for smooth background transitions */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-500 ease-linear"
        style={{
          backgroundImage: overlayBg ? `url('${overlayBg}')` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: overlayOpacity,
        }}
      />
      {/* Header + Nav: keep at top (sticky) */}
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
                  // client-side navigation to search results page
                  // eslint-disable-next-line @typescript-eslint/no-floating-promises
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
                  className="pl-3 pr-10 py-2 rounded-md w-64 sm:w-80 md:w-96 border border-gray-300 bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="absolute right-1 top-1/2 -translate-y-1/2 p-2 rounded-md bg-gray-200 hover:bg-gray-300"
                >
                  {/* search icon */}
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1 0 6.75 6.75a7.5 7.5 0 0 0 9.9 9.9z" />
                  </svg>
                </button>
              </div>
            </form>

            {/* Profile avatar + sign in button (farthest right) */}
            <div className="ml-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-300 rounded-md flex items-center justify-center overflow-hidden">
                <img src="/profile_icon.png" alt="Profile" className="w-8 h-8" />
              </div>
              <button type="button" className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300">
                Sign in
              </button>
            </div>
          </div>
        </header>

        {/* Nav: sample navigation under the title - opaque light grey background */}
        <nav className="w-full bg-gray-100/95 border-t border-b border-gray-200">
          <NavLinks />
        </nav>
      </div>

      {/* Main: welcome message and cards; welcome container is transparent */}
  <main className="flex-1 flex flex-col items-center justify-start p-8 pt-28">
        {/* Welcome container with a semi-opaque backdrop for contrast */}
        <div className="w-full max-w-4xl mb-6">
          <div className="bg-transparent p-4 flex items-start">
            <div className="bg-black/60 backdrop-blur-sm rounded-xl px-6 py-6 shadow-lg">
              <h2 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">Welcome to the TCG Marketplace</h2>
              <p className="mt-2 text-sm md:text-base text-gray-200">Buy, sell, and manage trading cards from your favorite TCGs.</p>
            </div>
          </div>
        </div>

  <div className="w-full max-w-6xl mt-[4.5rem]">
          <div className="rounded-2xl bg-transparent shadow-2xl p-16 backdrop-blur-sm min-h-[280px]">
            <div className="flex flex-col items-center">
              {/* Responsive row: stacked on xs, horizontal on sm+ */}
              <div className="w-full flex flex-col sm:flex-row sm:flex-wrap justify-center gap-6 items-center">
                <div className="w-full sm:w-80 md:w-96 lg:w-[28rem] xl:w-[32rem] flex-shrink-0">
                  <a
                    href="#"
                    aria-label="Magic the Gathering"
                    onMouseEnter={() => swapBg('/mtg-alien-7qaav99u6m1xd6gt.jpg')}
                    onFocus={() => swapBg('/mtg-alien-7qaav99u6m1xd6gt.jpg')}
                    onMouseLeave={() => swapBg('/card_shop.jpg')}
                    onBlur={() => swapBg('/card_shop.jpg')}
                    className="block bg-white rounded-lg shadow-lg p-6 h-48 sm:h-56 md:h-64 lg:h-72 xl:h-80 flex items-center justify-center transform transition-transform duration-200 ease-out hover:scale-105 hover:shadow-2xl hover:z-10 focus:outline-none focus:ring-4 focus:ring-gray-200"
                  >
                    <img src="/magic_logo.png" alt="Magic the Gathering" className="w-3/4 h-3/4 object-contain" />
                  </a>
                </div>

                <div className="w-full sm:w-80 md:w-96 lg:w-[28rem] xl:w-[32rem] flex-shrink-0">
                  <a
                    href="#"
                    aria-label="Yu-Gi-Oh"
                    onMouseEnter={() => swapBg('/yu-gi-oh-best-cards-feature.avif')}
                    onFocus={() => swapBg('/yu-gi-oh-best-cards-feature.avif')}
                    onMouseLeave={() => swapBg('/card_shop.jpg')}
                    onBlur={() => swapBg('/card_shop.jpg')}
                    className="block bg-white rounded-lg shadow-lg p-6 h-48 sm:h-56 md:h-64 lg:h-72 xl:h-80 flex items-center justify-center transform transition-transform duration-200 ease-out hover:scale-105 hover:shadow-2xl hover:z-10 focus:outline-none focus:ring-4 focus:ring-gray-200"
                  >
                    <img src="/yugioh_logo.png" alt="Yu-Gi-Oh" className="w-3/4 h-3/4 object-contain" />
                  </a>
                </div>

                <div className="w-full sm:w-80 md:w-96 lg:w-[28rem] xl:w-[32rem] flex-shrink-0">
                  <a
                    href="#"
                    aria-label="Pokemon"
                    onMouseEnter={() => swapBg('/pokemon-card-pictures-7g0mrmm3f22v4c2l.jpg')}
                    onFocus={() => swapBg('/pokemon-card-pictures-7g0mrmm3f22v4c2l.jpg')}
                    onMouseLeave={() => swapBg('/card_shop.jpg')}
                    onBlur={() => swapBg('/card_shop.jpg')}
                    className="block bg-white rounded-lg shadow-lg p-6 h-48 sm:h-56 md:h-64 lg:h-72 xl:h-80 flex items-center justify-center transform transition-transform duration-200 ease-out hover:scale-105 hover:shadow-2xl hover:z-10 focus:outline-none focus:ring-4 focus:ring-gray-200"
                  >
                    <img src="/pokemon_logo.png" alt="Pokemon" className="w-3/4 h-3/4 object-contain" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function NavLinks() {
  const pathname = usePathname();
  const links = [
    { href: '/', label: 'Home' },
    { href: '/browse', label: 'Browse' },
    { href: '/collections', label: 'Collections' },
    { href: '/about', label: 'About' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-3 flex gap-6 text-sm text-gray-700">
      {links.map(l => (
        <Link key={l.href} href={l.href} className={`hover:text-gray-900 ${pathname === l.href ? 'text-gray-900 font-semibold' : ''}`}>
          {l.label}
        </Link>
      ))}
      <span className="ml-auto text-xs text-gray-500">Sample nav (non-functional)</span>
    </div>
  );
}
