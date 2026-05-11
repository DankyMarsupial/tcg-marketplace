import React from 'react';
import SearchClient from './SearchClient';
import SiteHeader from '../components/SiteHeader';

// Server component to fetch recent sets
async function RecentSets() {
  // Server-side fetch directly from Scryfall to avoid relative URL issues
  let sets: any[] = [];
  try {
    const res = await fetch('https://api.scryfall.com/sets', { next: { revalidate: 60 } });
    if (res.ok) {
      const json = await res.json();
      sets = Array.isArray(json.data) ? json.data.slice(0, 20) : [];
    }
  } catch (e) {
    sets = [];
  }

  return (
    <div className="space-y-2">
      <h3 className="text-lg font-semibold">Recent Sets</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
        {sets.map((s: any) => (
          <div key={s.code} className="border rounded p-2">
            <div className="font-medium">{s.name}</div>
            <div className="text-sm text-slate-500">{s.released_at}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MTGPage() {
  return (
    <div>
      <SiteHeader />
      <main className="max-w-5xl mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Magic: The Gathering</h1>
          <div className="text-sm text-slate-500">Powered by Scryfall</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">Search / Popular Cards</h2>
            {/* client component */}
            <SearchClient />
          </div>

          <div>
            <RecentSets />
          </div>
        </div>
      </main>
    </div>
  );
}
