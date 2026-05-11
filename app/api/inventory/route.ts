import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      scryfallId,
      name,
      setName,
      rarity,
      imageUrl,
      oracleText,
      quantity = 1,
      condition = 'NM',
      foil = false,
      language = 'EN',
      purchasePrice = null,
      email,
    } = body;

    if (!scryfallId || !name || !email) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // find or create user by email
    const user = await prisma.user.upsert({
      where: { email },
      update: {},
      create: { email, name: email.split('@')[0] },
    });

    // upsert card
    const card = await prisma.card.upsert({
      where: { scryfallId },
      update: {
        name,
        setName,
        rarity,
        imageUrl,
        oracleText: oracleText || undefined,
      },
      create: {
        scryfallId,
        name,
        setName,
        rarity,
        imageUrl,
        oracleText: oracleText || undefined,
      }
    });

    // try to find existing inventory item with same keys
    const existing = await prisma.inventoryItem.findFirst({
      where: {
        userId: user.id,
        cardId: card.id,
        condition: condition,
        foil: foil,
        language: language,
      }
    });

    if (existing) {
      // increment quantity
      const updated = await prisma.inventoryItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + (quantity || 1) }
      });
      return NextResponse.json({ ok: true, inventoryId: updated.id });
    }

    // create new inventory item
    const created = await prisma.inventoryItem.create({
      data: {
        userId: user.id,
        cardId: card.id,
        quantity: quantity || 1,
        condition,
        foil,
        language,
        purchasePrice: purchasePrice || undefined,
      }
    });

    return NextResponse.json({ ok: true, inventoryId: created.id });
  } catch (e: any) {
    console.error('inventory POST error', e);
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
