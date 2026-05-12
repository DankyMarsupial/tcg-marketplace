import { NextResponse } from 'next/server';
import { prisma } from '../../../src/lib/prisma';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) return NextResponse.json({ error: 'Missing fields' }, { status: 400 });

  const user = await prisma.user.findUnique({ where: { email } });
  const pwd = (user as any)?.passwordHash;
  if (!user || !pwd) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });

  const ok = await bcrypt.compare(password, pwd);
    if (!ok) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });

    // return minimal user info
  const u = user as any;
  const out = { id: u.id, email: u.email, name: u.name, username: u.username, accountType: u.accountType };
    return NextResponse.json({ ok: true, user: out });
  } catch (e: any) {
    console.error('signin error', e);
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
