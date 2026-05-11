import { prisma } from '../../../src/lib/prisma';
import Link from 'next/link';
import SiteHeader from '../../../app/components/SiteHeader';
import InventoryTable from './InventoryTable';

export default async function InventoryViewPage({ searchParams }: { searchParams?: { [key: string]: string | string[] | undefined } }) {
  const store = typeof searchParams?.store === 'string' ? searchParams.store : 'unknown-store';

  // fetch inventory items for demo user (dev@local) for now
  const user = await prisma.user.findUnique({ where: { email: 'dev@local' }, include: { inventory: { include: { card: true } } } });

  const items = user?.inventory || [];

  // serialize items for client
  const serializable = items.map(i => ({
    id: i.id,
    quantity: i.quantity,
    condition: i.condition,
    foil: i.foil,
    createdAt: i.createdAt.toISOString(),
    card: {
      id: i.card.id,
      scryfallId: i.card.scryfallId,
      name: i.card.name,
      setName: i.card.setName,
      imageUrl: i.card.imageUrl,
      oracleText: i.card.oracleText,
    }
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader />

      <div className="max-w-6xl mx-auto p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Inventory — {store}</h1>
          <div className="flex gap-2">
            <Link href="/seller" className="px-3 py-2 bg-gray-100 rounded-md">Back</Link>
            <Link href="/inventory?store=store-1" className="px-3 py-2 bg-green-600 text-white rounded-md">Add cards</Link>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden p-6">
          <InventoryTable initialItems={serializable} />
        </div>
      </div>
    </div>
  );
}
