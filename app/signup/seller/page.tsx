"use client";

import { useState } from 'react';
import Button from '../../components/Button';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SellerSignup() {
  const pathname = usePathname();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [ownsStore, setOwnsStore] = useState(false);
  const [storeName, setStoreName] = useState('');
  const [storeLocation, setStoreLocation] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    if (password !== confirm) return setMessage('Passwords do not match');
    setLoading(true);
    try {
      const res = await fetch('/api/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, username, name, password, accountType: 'SELLER', ownsStore, storeName, storeLocation }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || 'Signup failed');
      setMessage('Seller account created');
    } catch (e: any) { setMessage(String(e.message || e)); } finally { setLoading(false); }
  }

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
            <span className="ml-auto text-xs text-gray-700">Create seller account</span>
          </div>
        </nav>
      </div>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
          <h1 className="text-2xl font-semibold mb-4">Create a Seller account</h1>
          {message && <div className="mb-4 text-sm text-red-600">{message}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Username</label>
              <input value={username} onChange={e => setUsername(e.target.value)} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input value={email} onChange={e => setEmail(e.target.value)} type="email" className="mt-1 block w-full rounded-md border-gray-200 shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input value={password} onChange={e => setPassword(e.target.value)} type="password" className="mt-1 block w-full rounded-md border-gray-200 shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Confirm password</label>
              <input value={confirm} onChange={e => setConfirm(e.target.value)} type="password" className="mt-1 block w-full rounded-md border-gray-200 shadow-sm" />
            </div>

            <div className="flex items-center gap-3">
              <input id="ownsStore" type="checkbox" checked={ownsStore} onChange={e => setOwnsStore(e.target.checked)} />
              <label htmlFor="ownsStore" className="text-sm">I own a physical store</label>
            </div>

            {ownsStore && (
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Store name</label>
                  <input value={storeName} onChange={e => setStoreName(e.target.value)} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Store location</label>
                  <input value={storeLocation} onChange={e => setStoreLocation(e.target.value)} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm" />
                </div>
              </div>
            )}

            <div>
              <Button type="submit" disabled={loading}>{loading ? 'Creating…' : 'Create seller account'}</Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
