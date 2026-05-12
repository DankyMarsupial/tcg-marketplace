import { NextResponse } from 'next/server';
import { load } from 'cheerio';
import { prisma } from '../../../src/lib/prisma';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = url.searchParams.get('q') || '';
  if (!q) return NextResponse.json({ error: 'Missing query' }, { status: 400 });

  // Use official Yugioh card DB search endpoint (as observed)
  const endpoint = `https://www.db.yugioh-card.com/yugiohdb/card_search.action?ope=1&sess=1&rp=10&sort=1&keyword=${encodeURIComponent(
    q
  )}&stype=1&othercon=2&link_m=2&releaseYStart=1999`;
  try {
    const res = await fetch(endpoint, { headers: { 'User-Agent': 'TCG-Marketplace/1.0 (+https://localhost)' } });
    if (!res.ok) return NextResponse.json({ error: 'limitlesstcg fetch error' }, { status: res.status });
    const html = await res.text();
    const $ = load(html);

    const origin = new URL(endpoint).origin;
    const items: any[] = [];
    const seen = new Set<string>();

    function normalizeHref(href: string | null) {
      if (!href) return null;
      if (href.startsWith('//')) return 'https:' + href;
      if (href.startsWith('/')) return 'https://www.db.yugioh-card.com' + href;
      try { return new URL(href, endpoint).toString(); } catch (e) { return null; }
    }

    // The DB search results render thumbnails using get_image.action?type=1&... for each card.
    // Locate those images and extract the nearest textual card name and any enclosing link.
    // Build a map from JS assignments like $('#card_image_0_1').attr('src','...') to the src value
    const jsSrcMap: Record<string, string> = {};
    for (const m of Array.from(html.matchAll(/\$\('#card_image_([0-9_]+)'\)\.attr\('\s*src\s*',\s*'([^']+)'\)\.show\(\);/g))) {
      const idx = m[1];
      const src = m[2];
      jsSrcMap[`card_image_${idx}`] = src;
    }

    // Look for img placeholders with ids like card_image_0_1 — they include alt/title attributes
    const placeholderImgs = $('img[id^="card_image_"]').toArray();
    for (const imgEl of placeholderImgs) {
      const img$ = $(imgEl);
      const id = img$.attr('id');
      const alt = img$.attr('alt')?.trim() || null;
      const title = img$.attr('title')?.trim() || null;
      const srcAttr = img$.attr('src') || null;
      const resolvedSrc = srcAttr || (id && jsSrcMap[id]) || null;

      const src = resolvedSrc ? (resolvedSrc.startsWith('http') ? resolvedSrc : 'https://www.db.yugioh-card.com' + resolvedSrc) : null;

      const name = alt || title || null;
      if (!name) continue;

      // try to find a nearby link (card detail) by traversing up and searching for an anchor
      let url: string | null = null;
      const a = img$.closest('a');
      if (a && a.length) {
        const rawHref = a.attr('href') || null;
        url = normalizeHref(rawHref);
      }

      if (url && seen.has(url)) continue;
      items.push({ name, set: null, imageUrl: src, url });
      if (url) seen.add(url);
      if (items.length >= 5) break;
    }

    // Annotate items with inventory presence (best-effort lookup by name)
    for (const it of items) {
      try {
        if (!it || !it.name) { it.inInventory = false; continue; }
        const card = await prisma.card.findFirst({ where: { name: it.name } });
        if (!card) { it.inInventory = false; continue; }
        const inv = await prisma.inventoryItem.findFirst({ where: { cardId: card.id } });
        if (inv) {
          it.inInventory = true;
          it.inventoryQuantity = inv.quantity || 1;
        } else {
          it.inInventory = false;
        }
      } catch (e) {
        it.inInventory = false;
      }
    }

    return NextResponse.json({ data: items }, { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } });
  } catch (err) {
    return NextResponse.json({ error: 'Network error' }, { status: 502 });
  }
}
