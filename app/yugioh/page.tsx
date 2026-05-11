import YugiohSearchClient from './SearchClient';
import SiteHeader from '../components/SiteHeader';

export default function YugiohPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />
      <main className="max-w-6xl mx-auto p-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Yu-Gi-Oh Card Search</h1>
          <p className="mt-2 text-sm text-gray-300">Search the official Yu-Gi-Oh! DB for card entries (image thumbnails & names).</p>
        </div>

        <div className="bg-gray-900 p-6 rounded shadow">
          <YugiohSearchClient />
        </div>
      </main>
    </div>
  );
}
