"use client";

import { useState } from 'react';
import Button from '../../components/Button';

export default function InventoryTable({ initialItems }: { initialItems: any[] }) {
  const [items, setItems] = useState(initialItems);
  const [deleting, setDeleting] = useState<Record<string, boolean>>({});

  async function handleDelete(id: string) {
    const ok = confirm('Delete this inventory item? This cannot be undone.');
    if (!ok) return;
    setDeleting(prev => ({ ...prev, [id]: true }));
    try {
      const res = await fetch(`/api/inventory/${id}`, { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
      if (!res.ok) throw new Error('Delete failed');
      setItems(items.filter(i => i.id !== id));
    } catch (e) {
      alert('Delete failed');
    } finally {
      setDeleting(prev => ({ ...prev, [id]: false }));
    }
  }

  return (
    <table className="w-full table-auto">
      <thead className="bg-gray-100">
        <tr>
          <th className="text-left p-3">Card</th>
          <th className="text-left p-3">Set</th>
          <th className="text-left p-3">Qty</th>
          <th className="text-left p-3">Condition</th>
          <th className="text-left p-3">Foil</th>
          <th className="text-left p-3">Added</th>
          <th className="text-left p-3">Actions</th>
        </tr>
      </thead>
      <tbody>
        {items.map(item => (
          <tr key={item.id} className="border-t">
            <td className="p-3 flex items-center gap-3">
              <img src={item.card.imageUrl || '/file.svg'} alt={item.card.name} className="w-12 h-12 object-cover rounded" />
              <div>
                <div className="font-medium">{item.card.name}</div>
                <div className="text-sm text-gray-600">{item.card.oracleText}</div>
              </div>
            </td>
            <td className="p-3">{item.card.setName}</td>
            <td className="p-3">{item.quantity}</td>
            <td className="p-3">{item.condition}</td>
            <td className="p-3">{item.foil ? 'Yes' : 'No'}</td>
            <td className="p-3 text-sm text-gray-600">{new Date(item.createdAt).toLocaleString()}</td>
            <td className="p-3">
              <Button onClick={() => handleDelete(item.id)} disabled={!!deleting[item.id]} variant="danger" className="px-3 py-1">
                {deleting[item.id] ? 'Deleting…' : 'Delete'}
              </Button>
            </td>
          </tr>
        ))}
        {items.length === 0 && (
          <tr>
            <td colSpan={7} className="p-6 text-center text-gray-600">No inventory items yet.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
