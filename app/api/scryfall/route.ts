import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = url.searchParams.get('q') || '';
  if (!q) return NextResponse.json({ error: 'Missing query' }, { status: 400 });

  const endpoint = `https://api.scryfall.com/cards/search?q=${encodeURIComponent(q)}`;
  try {
    const res = await fetch(endpoint);
    if (!res.ok) return NextResponse.json({ error: 'Scryfall error' }, { status: res.status });
    const data = await res.json();
    return NextResponse.json(data, {
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' },
    });
  } catch (err) {
    return NextResponse.json({ error: 'Network error' }, { status: 502 });
  }
}
