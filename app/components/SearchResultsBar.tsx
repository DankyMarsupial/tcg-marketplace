"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

type Engine = 'magic' | 'pokemon' | 'yugioh';

export default function SearchResultsBar({ initialEngine, initialQuery }: { initialEngine?: Engine; initialQuery?: string }) {
  const router = useRouter();
  const [engine, setEngine] = useState<Engine>(initialEngine || 'magic');
  const [q, setQ] = useState(initialQuery || '');

  function submit(e?: React.FormEvent) {
    if (e) e.preventDefault();
    const qv = (q || '').trim();
    if (!qv) return;
    router.push(`/search?engine=${engine}&q=${encodeURIComponent(qv)}`);
  }

  return (
    <div className="w-full bg-white/90 backdrop-blur-sm border-b border-gray-200 py-4">
      <div className="max-w-6xl mx-auto px-6">
        <form onSubmit={submit} className="flex items-center gap-3">
          <select value={engine} onChange={(e) => setEngine(e.target.value as Engine)} className="p-2 text-sm bg-white border border-gray-200 rounded-md">
            <option value="magic">MtG</option>
            <option value="pokemon">Pokemon</option>
            <option value="yugioh">Yu-Gi-Oh</option>
          </select>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search cards" className="flex-1 px-4 py-3 rounded-md border border-gray-200 outline-none" />
          <button type="submit" className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300">Search</button>
        </form>
      </div>
    </div>
  );
}
