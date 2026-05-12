"use client";

import React, { useState } from 'react';
import Button from '../components/Button';

export default function YugiohSearchClient() {
  const [query, setQuery] = useState('Dark Magician');
  const [data, setData] = useState<any|null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string|undefined>(undefined);

  async function doSearch(q: string) {
    setLoading(true);
    setError(undefined);
    try {
      const res = await fetch(`/api/yugioh?q=${encodeURIComponent(q)}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || 'Failed');
      setData(json);
    } catch (e: any) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <input value={query} onChange={(e) => setQuery(e.target.value)} className="border rounded px-3 py-2 w-full" />
        <Button onClick={() => doSearch(query)}>Search</Button>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div className="text-red-600">{error}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data?.data?.map((c: any, idx: number) => (
          <a key={c.url || c.name || idx} href={c.url || '#'} target="_blank" rel="noreferrer" className="block border rounded p-3 hover:shadow-md relative">
            <div className="flex gap-3 items-center">
              <img src={c.imageUrl || '/file.svg'} alt={c.name} className="w-20 h-28 object-cover rounded" />
              <div>
                <div className="font-semibold">{c.name}</div>
                <div className="text-sm text-slate-500">{c.set || 'Unknown set'}</div>
              </div>
            </div>
            {c.inInventory && (
              <div className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded">
                In inventory{c.inventoryQuantity ? ` (${c.inventoryQuantity})` : ''}
              </div>
            )}
          </a>
        ))}
      </div>
    </div>
  );
}
