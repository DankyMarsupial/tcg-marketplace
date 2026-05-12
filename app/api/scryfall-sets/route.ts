import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch('https://api.scryfall.com/sets');
    if (!res.ok) return NextResponse.json({ error: 'Scryfall sets error' }, { status: res.status });
    const data = await res.json();
    // return just the sets list
    return NextResponse.json(data.data.slice(0, 20), { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } });
  } catch (e) {
    return NextResponse.json({ error: 'Network error' }, { status: 502 });
  }
}
