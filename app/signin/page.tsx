"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import SiteHeader from '../components/SiteHeader';

export default function SignInPage() {
  const pathname = usePathname();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    try {
      const res = await fetch('/api/signin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || 'Signin failed');
      // store minimal user in localStorage
      localStorage.setItem('tcg_user', JSON.stringify(json.user));
      setMessage('Signed in — redirecting...');
      setTimeout(() => { window.location.href = '/'; }, 800);
    } catch (e: any) {
      setMessage(String(e.message || e));
    } finally {
      setLoading(false);
    }
  }

  const bg = '/card_shop.jpg';

  return (
    <div
      className="min-h-screen flex flex-col text-black relative"
      style={{
        backgroundImage: `url('${bg}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="pointer-events-none absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.0)' }} />

      <SiteHeader />

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white/95 rounded-xl shadow-lg p-6">
          <h1 className="text-2xl font-semibold mb-4">Sign in to TCG Marketplace</h1>
          <p className="text-sm text-gray-500 mb-6">Sign in to manage your stores and inventory.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input value={email} onChange={e => setEmail(e.target.value)} type="email" className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-blue-500 focus:border-blue-500" placeholder="you@example.com" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input value={password} onChange={e => setPassword(e.target.value)} type="password" className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-blue-500 focus:border-blue-500" placeholder="••••••••" />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center text-sm gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-gray-600">Remember me</span>
              </label>

              <Link href="/" className="text-sm text-blue-600">Forgot password?</Link>
            </div>

            <div>
              <button type="submit" disabled={loading} className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">{loading ? 'Signing in…' : 'Sign in'}</button>
            </div>
          </form>

          {message && <div className="mt-4 text-sm text-gray-700">{message}</div>}

          <div className="mt-6 text-center text-sm text-gray-600">
            New here? <Link href="/signup/choose" className="text-blue-600">Create an account</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
