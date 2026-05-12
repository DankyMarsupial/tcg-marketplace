"use client";

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';

type Engine = 'magic' | 'pokemon' | 'yugioh';

export default function UnifiedSearch() {
  const router = useRouter();
  const [engine, setEngine] = useState<Engine>('magic');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<any[] | null>(null);
  const [preview, setPreview] = useState<any[] | null>(null);
  const [previewPos, setPreviewPos] = useState<{ left: number; top: number; width: number } | null>(null);
  const debounceRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  async function doSearchNavigate(q?: string) {
    const qv = typeof q === 'string' ? q : query;
    if (!qv || !qv.trim()) return;
    // navigate to results page which will perform the full search
    router.push(`/search?engine=${engine}&q=${encodeURIComponent(qv)}`);
  }

  async function fetchPreview(qv: string) {
    if (!qv || !qv.trim()) {
      setPreview(null);
      return;
    }
    try {
      const endpoint = engine === 'magic'
        ? `/api/scryfall?q=${encodeURIComponent(qv)}`
        : engine === 'pokemon'
        ? `/api/pokemontcg?q=${encodeURIComponent(qv)}`
        : `/api/yugioh?q=${encodeURIComponent(qv)}`;
      const res = await fetch(endpoint);
      const json = await res.json();
      const arr = Array.isArray(json?.data) ? json.data : json?.data || [];
      setPreview(arr.slice(0, 5));
    } catch (e) {
      setPreview(null);
    }
  }

  function renderImage(item: any) {
    if (!item) return <img src="/file.svg" alt="card" className="w-20 h-28 object-cover rounded" />;
    if (item.image_uris) return <img src={item.image_uris.normal || item.image_uris.small} alt={item.name} className="w-20 h-28 object-cover rounded" />;
    if (item.imageUrl) return <img src={item.imageUrl} alt={item.name} className="w-20 h-28 object-cover rounded" />;
    return <img src="/file.svg" alt={item.name || 'card'} className="w-20 h-28 object-cover rounded" />;
  }

  function getLink(item: any) {
    if (!item) return '#';
    if (item.scryfall_uri) return item.scryfall_uri;
    if (item.url) return item.url;
    return '#';
  }

  useEffect(() => {
    // debounce preview fetch
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => {
      fetchPreview(query);
    }, 300) as unknown as number;
    return () => { if (debounceRef.current) window.clearTimeout(debounceRef.current); };
  }, [query, engine]);

  // Prefill engine and query from URL when on /search so header and results bar stay in sync
  useEffect(() => {
    try {
      if (typeof window === 'undefined') return;
      const p = new URLSearchParams(window.location.search);
      const e = p.get('engine');
      const q = p.get('q');
      // only prefill when on the search page to avoid interrupting other pages
      if (window.location.pathname && window.location.pathname.startsWith('/search')) {
        if (e) setEngine((e as Engine));
        if (q) setQuery(q);
      }
    } catch (err) {
      // ignore
    }
  }, []);

  // compute preview position
  useEffect(() => {
    function update() {
      const el = inputRef.current;
      if (!el) { setPreviewPos(null); return; }
      const r = el.getBoundingClientRect();
      setPreviewPos({ left: Math.max(8, r.left), top: r.bottom, width: Math.max(200, r.width) });
    }
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => { window.removeEventListener('resize', update); window.removeEventListener('scroll', update, true); };
  }, [preview, query]);

  // hide preview when clicking outside
  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!inputRef.current) return;
      const target = e.target as Node | null;
      if (target && inputRef.current && !inputRef.current.contains(target) && (target as HTMLElement).closest('.unified-preview') === null) {
        setPreview(null);
      }
    }
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, []);

  return (
    <div className="ml-auto flex items-start gap-3 relative">
      <div className="flex items-center bg-white rounded-md border border-gray-200 overflow-hidden">
        <select value={engine} onChange={(e) => setEngine(e.target.value as Engine)} className="p-2 text-sm bg-white border-r border-gray-200">
          <option value="magic">MtG</option>
          <option value="pokemon">Pokemon</option>
          <option value="yugioh">Yu-Gi-Oh</option>
        </select>
        <form onSubmit={(e) => { e.preventDefault(); doSearchNavigate(); }} className="flex items-center">
          <input ref={inputRef} name="q" value={query} onChange={(e) => setQuery(e.target.value)} className="pl-3 pr-3 py-2 w-80 md:w-[28rem] border-0 outline-none" placeholder={`Search ${engine} cards`} />
          <button type="submit" aria-label="Search" onClick={() => doSearchNavigate()} className="p-2 pr-3 pl-3 bg-gray-200 hover:bg-gray-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1 0 6.75 6.75a7.5 7.5 0 0 0 9.9 9.9z" />
            </svg>
          </button>
        </form>
      </div>

      {/* preview dropdown */}
      {preview && preview.length > 0 && previewPos && typeof document !== 'undefined' && createPortal(
        <div className="unified-preview bg-white border rounded shadow-lg z-[9999] p-2" style={{ position: 'fixed', left: previewPos.left, top: previewPos.top, width: previewPos.width }}>
          {preview.map((r: any, i: number) => (
            <div key={r.id || r.url || r.name + i} className="flex items-center gap-3 py-2 px-2 hover:bg-gray-50 border-b last:border-b-0">
              <div className="w-12 h-16 flex-shrink-0">
                {r.image_uris ? <img src={r.image_uris.small || r.image_uris.normal} alt={r.name} className="w-full h-full object-cover rounded" /> : r.imageUrl ? <img src={r.imageUrl} alt={r.name} className="w-full h-full object-cover rounded" /> : <img src="/file.svg" alt={r.name} className="w-full h-full object-cover rounded" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{r.name}</div>
                <div className="text-xs text-slate-500 truncate">{r.set_name || r.set || 'Unknown set'}</div>
              </div>
              {r.inInventory && <div className="text-xs bg-green-600 text-white px-2 py-1 rounded">In inventory</div>}
              <div>
                <a href={getLink(r)} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline">Open</a>
              </div>
            </div>
          ))}
        </div>, document.body)
      }
    </div>
  );
}
