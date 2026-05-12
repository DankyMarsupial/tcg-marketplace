"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Button from '../../components/Button';

export default function ChooseAccount() {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <div className="w-full sticky top-0 z-30 bg-opacity-90 backdrop-blur-sm">
        <header className="w-full bg-gray-100/95 border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-6 py-6 flex items-center">
            <h1 className="text-2xl font-bold text-gray-800">TCG Marketplace</h1>

            <nav className="ml-6">
              <div className="flex gap-4 text-sm">
                {[
                  { href: '/', label: 'Home' },
                  { href: '/browse', label: 'Browse' },
                  { href: '/seller', label: 'Seller' },
                  { href: '/about', label: 'About' },
                ].map(l => (
                  <Link key={l.href} href={l.href} className={`${pathname === l.href ? 'text-gray-900 font-semibold' : 'text-gray-600'}`}>
                    {l.label}
                  </Link>
                ))}
              </div>
            </nav>

            <div className="ml-auto flex items-center gap-3">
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
            <Link href="/" className="hover:text-gray-900">Home</Link>
            <Link href="/browse" className="hover:text-gray-900">Browse</Link>
            <Link href="/seller" className="hover:text-gray-900">Seller</Link>
            <span className="ml-auto text-xs text-gray-700">Create account</span>
          </div>
        </nav>
      </div>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold">Buyer</h2>
            <p className="text-sm text-gray-600 mt-2">Browse and purchase cards.</p>
            <div className="mt-4">
              <Link href="/signup/buyer"><Button variant="primary">Create Buyer Account</Button></Link>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold">Seller</h2>
            <p className="text-sm text-gray-600 mt-2">Sell and manage inventory for your store.</p>
            <div className="mt-4">
              <Link href="/signup/seller"><Button variant="primary">Create Seller Account</Button></Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
