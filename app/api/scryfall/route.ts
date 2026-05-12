import { NextResponse } from 'next/server';
import { prisma } from '../../../src/lib/prisma';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = url.searchParams.get('q') || '';
  if (!q) return NextResponse.json({ error: 'Missing query' }, { status: 400 });

  const endpoint = `https://api.scryfall.com/cards/search?q=${encodeURIComponent(q)}`;
  try {
    const res = await fetch(endpoint);
    if (!res.ok) return NextResponse.json({ error: 'Scryfall error' }, { status: res.status });
    const data = await res.json();

    // Annotate cards (data.data) with inventory presence (best-effort using scryfallId or name+set)
    if (data && Array.isArray(data.data)) {
      for (const card of data.data) {
        try {
          let found = null;
          if (card.id) {
            found = await prisma.card.findUnique({ where: { scryfallId: card.id } });
          }
          if (!found && card.name) {
            found = await prisma.card.findFirst({ where: { name: card.name, setName: card.set_name } });
          }
          if (found) {
            const inv = await prisma.inventoryItem.findFirst({ where: { cardId: found.id } });
            if (inv) {
              card.inInventory = true;
              card.inventoryQuantity = inv.quantity || 1;
            } else {
              card.inInventory = false;
            }
          } else {
            card.inInventory = false;
          }
        } catch (e) {
          card.inInventory = false;
        }
      }
    }

    return NextResponse.json(data, {
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' },
    });
  } catch (err) {
    return NextResponse.json({ error: 'Network error' }, { status: 502 });
  }
}
