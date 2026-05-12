"use client";

import Link from 'next/link';
import Button from '../components/Button';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import SiteHeader from '../components/SiteHeader';

export default function SellerPage() {
  const stores = [
    { id: 'store-1', name: "Richard's Cards", location: 'Brooklyn, NY', logo: '/file.svg', image: '/shop_outside.jpg' },
    { id: 'store-2', name: "Downtown TCG", location: 'San Francisco, CA', logo: '/file.svg', image: '/shop_outside.jpg' },
    { id: 'store-3', name: "City Collectibles", location: 'Austin, TX', logo: '/file.svg', image: '/shop_outside.jpg' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <SiteHeader />

      <main className="flex-1 max-w-6xl mx-auto p-6 mt-8">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-1/3 bg-white rounded-xl shadow p-6">
            <h2 className="text-2xl font-semibold">Hello, Seller!</h2>
            <p className="mt-3 text-sm text-gray-600">Manage your store inventory and listings here. Select a store to add cards to its inventory.</p>
          </div>

          <div className="md:flex-1">
            <h3 className="text-xl font-semibold mb-4">Your Stores</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {stores.map(store => (
                <div
                  key={store.id}
                  tabIndex={0}
                  className="bg-white rounded-lg border shadow transition-shadow duration-200 ease-out hover:shadow-2xl hover:z-10 focus:outline-none focus:ring-4 focus:ring-gray-200 overflow-hidden"
                >
                  <div className="flex flex-col">
                    {/* Top: horizontal image band */}
                    <div className="w-full h-36 sm:h-44 relative">
                      <img
                        src={store.image || '/shop_outside.jpg'}
                        alt={`${store.name} exterior`}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      {/* subtle overlay to improve contrast */}
                      <div className="absolute inset-0 bg-black/10" aria-hidden />
                    </div>

                    {/* Content below image */}
                    <div className="p-4 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center">
                            <img src={store.logo} alt={`${store.name} logo`} className="w-6 h-6" />
                          </div>
                          <div>
                            <div className="text-lg font-medium">{store.name}</div>
                            <div className="text-sm text-gray-500">{store.location}</div>
                          </div>
                        </div>

                        <p className="mt-3 text-sm text-gray-600">This store has X listings and Y inventory items.</p>
                      </div>

                      <div className="mt-4 flex items-center justify-end gap-3">
                        <Button href={`/inventory/view?store=${store.id}`} variant="secondary" className="text-sm">View</Button>
                        <Button href={`/inventory?store=${store.id}`} variant="primary">Add cards to inventory</Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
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
    { href: '/seller', label: 'Seller' },
    { href: '/about', label: 'About' },
  ];

  return (
    <div className="flex gap-4 text-sm">
      {links.map(l => (
        <Link key={l.href} href={l.href} className={`${pathname === l.href ? 'text-gray-900 font-semibold' : 'text-gray-600'}`}>
          {l.label}
        </Link>
      ))}
    </div>
  );
}
