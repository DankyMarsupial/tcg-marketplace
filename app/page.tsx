import BackgroundSlideshow from "./components/BackgroundSlideshow";

const BG_IMAGES = [
  "/mtg-alien-7qaav99u6m1xd6gt.jpg",
  "/pokemon-card-pictures-7g0mrmm3f22v4c2l.jpg",
  "/yu-gi-oh-best-cards-feature.avif",
  "/lorcana-winnie-the-pooh-honey-wizard-card-art-header.png.webp",
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <BackgroundSlideshow images={BG_IMAGES} intervalMs={7000} />
      {/* Header: title top-left */}
      <header className="w-full">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <h1 className="text-2xl font-bold">TCG Marketplace</h1>
        </div>
      </header>

      {/* Nav: sample navigation under the title */}
      <nav className="w-full border-t border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-3 flex gap-6 text-sm text-gray-600">
          <a className="hover:text-gray-900">Home</a>
          <a className="hover:text-gray-900">Browse</a>
          <a className="hover:text-gray-900">Collections</a>
          <a className="hover:text-gray-900">About</a>
          <a className="ml-auto text-xs text-gray-400">Sample nav (non-functional)</a>
        </div>
      </nav>

      {/* Main: dark gradient with elevated empty content box */}
      <main className="flex-1 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 flex items-center justify-center p-8">
        <div className="w-full max-w-4xl">
          <div className="rounded-2xl bg-white/95 dark:bg-white/5 shadow-2xl p-12 backdrop-blur-sm min-h-[280px]">
            {/* Elevated empty content box — content will be added here later */}
          </div>
        </div>
      </main>
    </div>
  );
}
