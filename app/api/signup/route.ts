import { NextResponse } from 'next/server';
import { prisma } from '../../../src/lib/prisma';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
  try {
    const body = await req.json();
  const { email, username, name, password, accountType, ownsStore, storeName, storeLocation } = body;
    if (!email || !password) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // basic password strength check
    if (typeof password !== 'string' || password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await prisma.user.upsert({
      where: { email },
      // cast payloads to any to avoid prisma client type issues in the build step
      update: ( { username: username || undefined, name: name || email.split('@')[0], passwordHash: hashed, accountType: accountType || undefined, ownsStore: ownsStore || undefined, storeName: storeName || undefined, storeLocation: storeLocation || undefined } as any ),
      create: ( { email, username: username || undefined, name: name || email.split('@')[0], passwordHash: hashed, accountType: accountType || 'BUYER', ownsStore: ownsStore || false, storeName: storeName || undefined, storeLocation: storeLocation || undefined } as any )
    });

    return NextResponse.json({ ok: true, userId: user.id });
  } catch (e: any) {
    console.error('signup error', e);
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
