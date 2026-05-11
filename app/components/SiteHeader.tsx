"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Button from './Button';

export default function SiteHeader({ children }: { children?: React.ReactNode }) {
  const pathname = usePathname();
  const [user, setUser] = useState<{ name?: string; email?: string } | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('tcg_user');
      if (raw) setUser(JSON.parse(raw));
    } catch (e) {
      setUser(null);
    }
  }, [pathname]);

  function signOut() {
    const ok = confirm('Sign out? You will need to sign in again to access your account.');
    if (!ok) return;
    localStorage.removeItem('tcg_user');
    setUser(null);
    // reload to update UI
    window.location.href = '/';
  }

  return (
    <div className="w-full sticky top-0 z-30 bg-opacity-90 backdrop-blur-sm">
      <header className="w-full bg-gray-100/95 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center">
          <h1 className="text-2xl font-bold text-gray-800">TCG Marketplace</h1>

          <nav className="ml-6">
            <div className="flex gap-4 text-sm">
              <Link href="/" className={`hover:text-gray-900 ${pathname === '/' ? 'text-gray-900 font-semibold' : 'text-gray-600'}`}>Home</Link>
              <Link href="/browse" className={`hover:text-gray-900 ${pathname === '/browse' ? 'text-gray-900 font-semibold' : 'text-gray-600'}`}>Browse</Link>
              <Link href="/seller" className={`hover:text-gray-900 ${pathname === '/seller' ? 'text-gray-900 font-semibold' : 'text-gray-600'}`}>Seller</Link>
              <Link href="/about" className={`hover:text-gray-900 ${pathname === '/about' ? 'text-gray-900 font-semibold' : 'text-gray-600'}`}>About</Link>
            </div>
          </nav>

          {/* header children (search form, etc) */}
          {children}

          <div className="ml-auto flex items-center gap-3">
            <div className="text-sm text-gray-700">{user ? `Hello, ${user.name || user.email}` : ''}</div>
            {user ? (
              <Button onClick={signOut} variant="secondary">Sign out</Button>
            ) : (
              <Link href="/signin" className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Sign in</Link>
            )}
          </div>
        </div>
      </header>

      <nav className="w-full bg-gray-100/95 border-t border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-3 flex gap-6 text-sm text-gray-700">
          <span className="ml-auto text-xs text-gray-500">Sample nav</span>
        </div>
      </nav>
    </div>
  );
}
