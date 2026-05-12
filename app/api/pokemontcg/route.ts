import { NextResponse } from 'next/server';
import { load } from 'cheerio';
import { prisma } from '../../../src/lib/prisma';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = url.searchParams.get('q') || '';
  if (!q) return NextResponse.json({ error: 'Missing query' }, { status: 400 });

  // NOTE: pkmncards.com doesn't offer a JSON API here; we'll fetch the search results HTML.
  // Assumption: the site supports a simple search query via `?s=<query>` (common for WordPress sites).
  // If the site's search URL differs, update the endpoint accordingly.
  // Use limitlesstcg.com search results (first option): the site supports a
  // simple search query via `?s=<query>` (WordPress-style search).
  const endpoint = `https://limitlesstcg.com/cards?q=${encodeURIComponent(q)}`;
  try {
    const res = await fetch(endpoint, { headers: { 'User-Agent': 'TCG-Marketplace/1.0 (+https://localhost)' } });
    if (!res.ok) return NextResponse.json({ error: 'limitlesstcg fetch error' }, { status: res.status });
    const html = await res.text();
    // Parse HTML and extract card entries using a few heuristics to be tolerant of layout changes
    const $ = load(html);
  const candidates = $('article, .post, .search-result, .card-item, .card, .entry, .result, .ct-card').toArray();
  const items: any[] = [];
    const origin = new URL(endpoint).origin;

  function extractImgFrom($el: any) {
      // prefer <img> attributes (src, data-src, data-lazy, data-original, srcset)
      const img = $el.find('img').first();
      const attrs = ['src', 'data-src', 'data-lazy', 'data-original', 'data-srcset', 'data-lazy-src', 'data-lazy-srcset'];
      if (img && img.length) {
        for (const a of attrs) {
          const val = img.attr(a);
          if (!val) continue;
          // handle srcset - take the first URL before space/comma
          const candidate = val.split(',')[0].trim().split(' ')[0];
          if (candidate) {
            // skip tiny/gravatar/logo images heuristically
            const low = candidate.toLowerCase();
            if (low.includes('logo') || low.includes('patreon') || low.includes('author_picture') || low.includes('gravatar')) return null;
            // normalize protocol-relative and root-relative URLs
            if (candidate.startsWith('//')) return 'https:' + candidate;
            if (candidate.startsWith('/')) return origin + candidate;
            return candidate;
          }
        }
      }

      // try <picture> or <source srcset>
      const source = $el.find('picture source, source').first();
      if (source && source.length) {
        const val = source.attr('srcset') || source.attr('data-srcset');
        if (val) {
          const candidate = val.split(',')[0].trim().split(' ')[0];
          if (candidate) {
            if (candidate.startsWith('//')) return 'https:' + candidate;
            if (candidate.startsWith('/')) return origin + candidate;
            return candidate;
          }
        }
      }

      return null;
    }

    // Helper: normalize hrefs to absolute URLs
    function normalizeHref(href: string | null) {
      if (!href) return null;
      const low = href.toLowerCase();
      if (low.startsWith('http://') || low.startsWith('https://')) return href;
      if (low.startsWith('//')) return 'https:' + href;
      if (href.startsWith('/')) return origin + href;
      // relative path
      try {
        return new URL(href, endpoint).toString();
      } catch (e) {
        return null;
      }
    }

    // First, try to collect anchors that link directly to card detail pages: '/cards/{SET}/{id}'
  // target anchors that contain an image with class 'card' (the results grid uses <img class="card">
  const anchors = $('a:has(img.card)').toArray();
    const seen = new Set<string>();
  // allow alphanumeric ids (some cards use TG5, GG30, etc.)
  const cardHrefRegex = /\/cards\/[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+/;
    // prefer anchors that include an <img> and match card detail pattern
    for (const aEl of anchors) {
      const a$ = $(aEl);
      const rawHref = a$.attr('href') || null;
      if (!rawHref) continue;
      if (!cardHrefRegex.test(rawHref)) continue;
      // ensure it contains an image (cards are image-first)
      if (a$.find('img').length === 0) continue;

      const url = normalizeHref(rawHref);
      if (!url || seen.has(url)) continue;

      const img = extractImgFrom(a$) || null;
      // Prefer image alt text for names; if missing, derive a placeholder from the href (SET + id)
      let name = a$.find('img').first().attr('alt')?.trim() || null;
      if (!name && rawHref) {
        // rawHref like '/cards/ASC/55' -> 'ASC 55'
        const parts = rawHref.split('/').filter(Boolean);
        if (parts.length >= 3) name = `${parts[1]} ${parts[2]}`;
      }

      let set: string | null = null;
      const parent = a$.parent();
      const setCandidate = parent.find('.set, small, .card-set').first().text().trim();
      if (setCandidate) set = setCandidate;

      if (name) {
        items.push({ name, set: set || null, imageUrl: img || null, url });
        seen.add(url);
      }
      if (items.length >= 5) break;
    }

    // If no direct card anchors found, fall back to previous heuristic over candidates
    if (items.length === 0) {
      const preferred: any[] = [];
      const others: any[] = [];

      for (const el of candidates) {
        const el$ = $(el);
        const a = el$.find('a').first();
        const rawHref = a.attr('href') || null;
        const url = normalizeHref(rawHref);
        const img = extractImgFrom(el$) || null;

        let name = el$.find('h2, h3, .card-title, .entry-title, .title').first().text().trim();
        if (!name) name = a.text().trim();

        let set: string | null = el$.find('.set, .card-set, .entry-meta, .meta, .subtitle, .card-subtitle, .post-meta').first().text().trim() || null;
        if (!set) {
          const small = el$.find('small').first().text().trim();
          set = small || null;
        }

        const skipPatterns = ['/', '#', '/about', '/contact', 'patreon.com', 'twitter.com', 'facebook.com', 'gravatar.com'];
        const lowHref = (url || '').toLowerCase();
        const isSkip = skipPatterns.some(p => lowHref === p || lowHref.includes(p));

        if (!name || isSkip) continue;

        const entry = { name, set: set || null, imageUrl: img || null, url: url || null };

        if (lowHref.includes('/cards/')) preferred.push(entry);
        else others.push(entry);
      }

      const merged = [...preferred, ...others].slice(0, 5);
      items.push(...merged);
    }

    // Fallback: if no structured candidates found, grab anchors that contain images
    if (items.length === 0) {
      const anchors = $('a:has(img)').toArray();
      for (const aEl of anchors) {
        const a$ = $(aEl);
        const href = a$.attr('href') || null;
        const img = a$.find('img').first().attr('src') || null;
        // name: alt text of image or link text
        const name = a$.find('img').first().attr('alt')?.trim() || a$.text().trim() || null;
        if (name) items.push({ name, set: null, imageUrl: img || null, url: href || null });
        if (items.length >= 5) break;
      }
    }

    // Annotate items with inventory presence (best-effort lookup by name + optional set)
    for (const it of items) {
      try {
        if (!it || !it.name) { it.inInventory = false; continue; }
        const where: any = { name: it.name };
        if (it.set) where.setName = it.set;
        const card = await prisma.card.findFirst({ where });
        if (!card) { it.inInventory = false; continue; }
        const inv = await prisma.inventoryItem.findFirst({ where: { cardId: card.id } });
        if (inv) {
          it.inInventory = true;
          it.inventoryQuantity = inv.quantity || 1;
        } else {
          it.inInventory = false;
        }
      } catch (e) {
        // non-fatal: treat as not present
        it.inInventory = false;
      }
    }

    return NextResponse.json({ data: items }, { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } });
  } catch (err) {
    return NextResponse.json({ error: 'Network error' }, { status: 502 });
  }
}
