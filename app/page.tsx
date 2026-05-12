"use client";

import Link from 'next/link';
import { useState, useRef, useEffect } from "react";
import { usePathname } from 'next/navigation';
import SiteHeader from './components/SiteHeader';
import UnifiedSearch from './components/UnifiedSearch';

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
      <SiteHeader>
        <UnifiedSearch />
      </SiteHeader>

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
          <div className="rounded-2xl bg-transparent shadow-2xl p-12 backdrop-blur-sm">
            {/* Top row: Explore local game stores */}
            <div className="mb-8">
              <h3 className="text-lg text-white font-semibold uppercase tracking-wide bg-black/60 px-3 py-1 rounded-md inline-block">explore local game stores in your area</h3>
              <div className="mt-4 w-full flex gap-6 flex-wrap justify-center">
                {/* sample Phoenix stores */}
                {[
                  { slug: 'desert-game-stop', name: 'Desert Game Stop', addr: '1901 E Camelback Rd', phone: '(602) 555-0191', hours: 'Mon–Sat 10:00–19:00' },
                  { slug: 'valley-cards-games', name: 'Valley Cards & Games', addr: '1234 N Central Ave', phone: '(602) 555-0123', hours: 'Mon–Sun 09:00–20:00' },
                  { slug: 'phoenix-tcg', name: 'Phoenix TCG', addr: '567 W Monroe St', phone: '(602) 555-0456', hours: 'Tue–Sun 11:00–18:00' },
                  { slug: 'downtown-card-shop', name: 'Downtown Card Shop', addr: '80 E Washington St', phone: '(602) 555-0789', hours: 'Mon–Fri 10:00–18:00' },
                ].map((s) => (
                  <Link key={s.slug} href={`/stores/${s.slug}`} className="w-64">
                    <div className="block bg-white rounded-lg shadow-lg p-4 h-44 flex flex-col gap-2 transform transition-transform duration-200 ease-out hover:scale-105 hover:shadow-2xl hover:z-10 focus:outline-none focus:ring-4 focus:ring-gray-200">
                      <div className="h-28 bg-gray-100 rounded overflow-hidden flex items-center justify-center">
                        <img src="/file.svg" alt={s.name} className="w-24 h-24 object-contain" />
                      </div>
                      <div className="mt-1">
                        <div className="font-semibold text-gray-800 truncate">{s.name}</div>
                        <div className="text-xs text-gray-500 truncate">{s.addr}</div>
                      </div>
                      <div className="mt-auto text-xs text-gray-600">Phoenix, AZ</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200/20 pt-8">
              <div className="mb-4">
                <h3 className="text-lg text-white font-semibold uppercase tracking-wide bg-black/60 px-3 py-1 rounded-md inline-block">explore by card game</h3>
              </div>
              <div className="flex flex-row flex-wrap justify-center gap-6 items-center">
                <div className="w-72 md:w-80 lg:w-[28rem] flex-shrink-0">
                  <a
                    href="/mtg"
                    aria-label="Magic the Gathering"
                    onMouseEnter={() => swapBg('/mtg-alien-7qaav99u6m1xd6gt.jpg')}
                    onFocus={() => swapBg('/mtg-alien-7qaav99u6m1xd6gt.jpg')}
                    onMouseLeave={() => swapBg('/card_shop.jpg')}
                    onBlur={() => swapBg('/card_shop.jpg')}
                    className="block bg-white rounded-lg shadow-lg p-6 h-48 flex items-center justify-center transform transition-transform duration-200 ease-out hover:scale-105 hover:shadow-2xl hover:z-10 focus:outline-none focus:ring-4 focus:ring-gray-200"
                  >
                    <img src="/magic_logo.png" alt="Magic the Gathering" className="w-3/4 h-3/4 object-contain" />
                  </a>
                </div>

                <div className="w-72 md:w-80 lg:w-[28rem] flex-shrink-0">
                  <a
                    href="/yugioh"
                    aria-label="Yu-Gi-Oh"
                    onMouseEnter={() => swapBg('/yu-gi-oh-best-cards-feature.avif')}
                    onFocus={() => swapBg('/yu-gi-oh-best-cards-feature.avif')}
                    onMouseLeave={() => swapBg('/card_shop.jpg')}
                    onBlur={() => swapBg('/card_shop.jpg')}
                    className="block bg-white rounded-lg shadow-lg p-6 h-48 flex items-center justify-center transform transition-transform duration-200 ease-out hover:scale-105 hover:shadow-2xl hover:z-10 focus:outline-none focus:ring-4 focus:ring-gray-200"
                  >
                    <img src="/yugioh_logo.png" alt="Yu-Gi-Oh" className="w-3/4 h-3/4 object-contain" />
                  </a>
                </div>

                <div className="w-72 md:w-80 lg:w-[28rem] flex-shrink-0">
                  <a
                    href="/pokemon"
                    aria-label="Pokemon"
                    onMouseEnter={() => swapBg('/pokemon-card-pictures-7g0mrmm3f22v4c2l.jpg')}
                    onFocus={() => swapBg('/pokemon-card-pictures-7g0mrmm3f22v4c2l.jpg')}
                    onMouseLeave={() => swapBg('/card_shop.jpg')}
                    onBlur={() => swapBg('/card_shop.jpg')}
                    className="block bg-white rounded-lg shadow-lg p-6 h-48 flex items-center justify-center transform transition-transform duration-200 ease-out hover:scale-105 hover:shadow-2xl hover:z-10 focus:outline-none focus:ring-4 focus:ring-gray-200"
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
