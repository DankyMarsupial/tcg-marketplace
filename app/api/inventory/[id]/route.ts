import { NextResponse } from 'next/server';
import { prisma } from '../../../../src/lib/prisma';

// context typing can vary between Next versions; accept any to be compatible at build time
export async function DELETE(req: Request, context: any) {
  const { params } = context || {};
  try {
    let id = params?.id;

    // fallback: accept id in body for clients that can't supply params
    if (!id) {
      try {
        const body = await req.json();
        if (body && body.id) id = body.id;
      } catch (err) {
        // ignore
        console.error('Failed to parse DELETE body', err);
      }
    }

    if (!id) {
      console.error('inventory DELETE missing id (params/body)');
      return NextResponse.json({ error: 'Missing id' }, { status: 400 });
    }

    // ensure the item exists
    const existing = await prisma.inventoryItem.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    await prisma.inventoryItem.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error('inventory DELETE error', e);
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
