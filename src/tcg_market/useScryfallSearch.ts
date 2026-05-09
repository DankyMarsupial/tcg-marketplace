import { useEffect, useState, useRef } from 'react';

export function useScryfallSearch(query: string) {
  const [data, setData] = useState<any|null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string|undefined>(undefined);
  const abortRef = useRef<AbortController| null>(null);

  useEffect(() => {
    if (!query) {
      setData(null);
      setError(undefined);
      return;
    }

    // debounce
    const id = setTimeout(() => {
      if (abortRef.current) abortRef.current.abort();
      const ac = new AbortController();
      abortRef.current = ac;
      setLoading(true);
      setError(undefined);

      fetch(`/api/scryfall?q=${encodeURIComponent(query)}`, { signal: ac.signal })
        .then(r => {
          if (!r.ok) throw new Error('Network response was not ok');
          return r.json();
        })
        .then(json => setData(json))
        .catch(e => {
          if (e.name === 'AbortError') return;
          setError(String(e));
        })
        .finally(() => setLoading(false));
    }, 350);

    return () => {
      clearTimeout(id);
      if (abortRef.current) abortRef.current.abort();
    };
  }, [query]);

  return { data, loading, error };
}
