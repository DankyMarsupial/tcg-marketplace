"use client";

export const dynamic = 'force-dynamic';

import React, { useState } from 'react';
import Link from 'next/link';
import { useScryfallSearch } from '../../src/tcg_market/useScryfallSearch';
import Button from '../components/Button';
import SiteHeader from '../components/SiteHeader';

export default function InventoryPage() {
  const [store, setStore] = useState('unknown-store');
  const [query, setQuery] = useState('t:creature');

  // read URL params on client
  React.useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      setStore(p.get('store') || 'unknown-store');
      setQuery(p.get('q') || 't:creature');
    } catch (e) {
      // ignore
    }
  }, []);
  const { data, loading, error } = useScryfallSearch(query);
  const [adding, setAdding] = useState<Record<string, boolean>>({});
  const [message, setMessage] = useState<string | null>(null);

  async function addToInventory(card: any) {
    setMessage(null);
    setAdding(prev => ({ ...prev, [card.id]: true }));
    try {
      const payload = {
        scryfallId: card.id,
        name: card.name,
        setName: card.set_name,
        rarity: card.rarity,
        imageUrl: card.image_uris?.normal || card.image_uris?.small || null,
        oracleText: card.oracle_text || card.oracleText || null,
        quantity: 1,
        condition: 'NM',
        foil: false,
        language: 'EN',
        purchasePrice: null,
        email: 'dev@local'
      };

      const res = await fetch('/api/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || 'Failed');
      setMessage('Added to inventory');
    } catch (e: any) {
      setMessage(`Error: ${String(e.message || e)}`);
    } finally {
      setAdding(prev => ({ ...prev, [card.id]: false }));
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader />

      <div className="max-w-6xl mx-auto p-8">
        <h1 className="text-2xl font-bold mb-4">Add cards to inventory — {store}</h1>

        {message && <div className="mb-4 text-sm text-green-700">{message}</div>}

        {loading && <p>Loading...</p>}
        {error && <p className="text-red-600">Error: {String(error)}</p>}

        {!loading && data && data.data && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {data.data.map((card: any) => (
              <div key={card.id} className="bg-white rounded-lg shadow p-4">
                <div className="h-44 flex items-center justify-center">
                  <img src={card.image_uris?.normal || card.image_uris?.small || '/file.svg'} alt={card.name} className="max-h-full object-contain" />
                </div>
                <div className="mt-3">
                  <h3 className="text-lg font-semibold">{card.name}</h3>
                  <p className="text-sm text-gray-700">{card.set_name}</p>
                </div>

                <div className="mt-4 flex items-center justify-end gap-3">
                  <Button onClick={() => addToInventory(card)} disabled={!!adding[card.id]} variant="primary">
                    {adding[card.id] ? 'Adding…' : 'Add to inventory'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
