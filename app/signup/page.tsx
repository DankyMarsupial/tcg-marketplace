"use client";

import { useState } from 'react';
import Button from '../components/Button';
import Link from 'next/link';

export default function SignUpPage() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    if (password !== confirm) {
      setMessage('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, name, password }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || 'Signup failed');
      setMessage('Account created');
      setEmail(''); setName(''); setPassword(''); setConfirm('');
    } catch (e: any) {
      setMessage(String(e.message || e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-semibold mb-4">Create an account</h1>
        {message && <div className="mb-4 text-sm text-red-600">{message}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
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

          <div>
            <Button type="submit" disabled={loading}>{loading ? 'Creating…' : 'Create account'}</Button>
          </div>
        </form>

        <div className="mt-4 text-sm text-gray-600">Already have an account? <Link href="/signin" className="text-blue-600">Sign in</Link></div>
      </div>
    </div>
  );
}
