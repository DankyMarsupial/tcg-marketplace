"use client";

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function SellerPage() {
  const stores = [
    { id: 'store-1', name: "Richard's Cards", location: 'Brooklyn, NY', logo: '/file.svg' },
    { id: 'store-2', name: "Downtown TCG", location: 'San Francisco, CA', logo: '/file.svg' },
    { id: 'store-3', name: "City Collectibles", location: 'Austin, TX', logo: '/file.svg' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <header className="w-full sticky top-0 z-30 bg-gray-100/95 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center">
          <h1 className="text-2xl font-bold text-gray-800">TCG Marketplace</h1>

          <nav className="ml-6">
            <NavLinks />
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-300 rounded-md flex items-center justify-center overflow-hidden">
              <img src="/profile_icon.png" alt="Profile" className="w-8 h-8" />
            </div>
            <button type="button" className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300">
              Sign in
            </button>
          </div>
        </div>
      </header>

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
                <div key={store.id} className="bg-white rounded-lg border shadow-sm p-4 flex flex-col">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center">
                      <img src={store.logo} alt={`${store.name} logo`} className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="text-lg font-medium">{store.name}</div>
                      <div className="text-sm text-gray-500">{store.location}</div>
                    </div>
                  </div>

                  <div className="mt-4 flex-1">
                    <p className="text-sm text-gray-600">This store has X listings and Y inventory items.</p>
                  </div>

                  <div className="mt-4 flex items-center justify-end gap-3">
                    <button className="px-3 py-2 rounded-md bg-gray-100 text-sm border border-gray-200">View</button>
                    <button className="px-3 py-2 rounded-md bg-green-600 text-white hover:bg-green-700">Add cards to inventory</button>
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
