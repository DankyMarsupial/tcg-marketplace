"use client";

import React, { useState } from 'react';
import { useScryfallSearch } from '../../src/tcg_market/useScryfallSearch';
import Button from '../components/Button';

export default function SearchClient() {
  const [query, setQuery] = useState('');
  const { data, loading, error } = useScryfallSearch(query);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <input
          className="border rounded px-3 py-2 w-full"
          placeholder="Search Magic cards (e.g. Tolarian Scholar)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button onClick={() => setQuery(query)}>
          Search
        </Button>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div className="text-red-600">{String(error)}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data?.data?.map((c: any) => (
          <div key={c.id} className="border rounded p-3 flex gap-3 items-center relative">
            <img src={c.image_uris?.small || '/file.svg'} alt={c.name} className="w-20 h-28 object-cover rounded" />
            <div>
              <div className="font-semibold">{c.name}</div>
              <div className="text-sm text-slate-500">{c.set_name} • {c.collector_number}</div>
            </div>
            {c.inInventory && (
              <div className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded">
                In inventory{c.inventoryQuantity ? ` (${c.inventoryQuantity})` : ''}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
