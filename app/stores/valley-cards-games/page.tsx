import Link from 'next/link';

export default function ValleyCardsGames() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-2xl font-bold mb-2">Valley Cards & Games</h1>
        <p className="text-sm text-gray-600">1234 N Central Ave, Phoenix, AZ</p>
        <p className="mt-4"><strong>Phone:</strong> (602) 555-0123</p>
        <p className="mt-2"><strong>Hours:</strong> Mon–Sun 09:00–20:00</p>
        <div className="mt-6">
          <Link href="/" className="text-blue-600 hover:underline">← Back</Link>
        </div>
      </div>
    </div>
  );
}
