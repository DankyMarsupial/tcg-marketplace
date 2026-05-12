import SiteHeader from '../components/SiteHeader';
import SearchResultsBar from '../components/SearchResultsBar';

export const dynamic = 'force-dynamic';

async function fetchResults(engine: string, q: string) {
  const endpoint = engine === 'magic'
    ? `/api/scryfall?q=${encodeURIComponent(q)}`
    : engine === 'pokemon'
    ? `/api/pokemontcg?q=${encodeURIComponent(q)}`
    : `/api/yugioh?q=${encodeURIComponent(q)}`;

  const res = await fetch(endpoint);
  if (!res.ok) throw new Error('Search failed');
  const json = await res.json();
  return Array.isArray(json?.data) ? json.data : json?.data || [];
}

export default async function SearchPage({ searchParams }: { searchParams: any }) {
  const sp = await searchParams;
  const engine = ((sp?.engine) || 'magic').toLowerCase();
  const q = sp?.q || '';
  let results: any[] = [];
  let error: string | null = null;

  if (q) {
    try {
      results = await fetchResults(engine, q);
    } catch (e: any) {
      error = String(e?.message || e);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader />
      <SearchResultsBar initialEngine={engine as any} initialQuery={q} />
      <div className="max-w-6xl mx-auto p-8 pt-6">
        <h1 className="text-2xl font-bold mb-4">Search results — {engine.toUpperCase()}</h1>
        {error && <div className="text-red-600">{error}</div>}
        {!q && <div className="text-sm text-gray-600">Enter a query from the home search bar.</div>}
        {q && results && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {results.map((r: any, i: number) => (
              <div key={r.id || r.url || r.name + i} className="bg-white rounded-lg shadow p-4 relative">
                <div className="h-40 flex items-center justify-center">
                  {r.image_uris ? <img src={r.image_uris.normal || r.image_uris.small} alt={r.name} className="max-h-full object-contain" /> : r.imageUrl ? <img src={r.imageUrl} alt={r.name} className="max-h-full object-contain" /> : <img src="/file.svg" alt={r.name} className="max-h-full object-contain" />}
                </div>
                <div className="mt-3">
                  <h3 className="text-lg font-semibold truncate">{r.name}</h3>
                  <p className="text-sm text-gray-700">{r.set_name || r.set || 'Unknown set'}</p>
                </div>
                {r.inInventory && (
                  <div className="absolute top-3 right-3 bg-green-600 text-white text-xs px-2 py-1 rounded">In inventory{r.inventoryQuantity ? ` (${r.inventoryQuantity})` : ''}</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
