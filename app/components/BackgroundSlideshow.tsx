"use client";
import React, { useEffect, useState } from "react";

type Props = {
  images: string[];
  intervalMs?: number;
};

export default function BackgroundSlideshow({
  images,
  intervalMs = 6000,
}: Props) {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    // preload images
    const imgs: HTMLImageElement[] = [];
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
      imgs.push(img);
    });

    if (!isPlaying) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, intervalMs);

    return () => clearInterval(t);
  }, [images, intervalMs, isPlaying]);

  const goPrev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const goNext = () => setIndex((i) => (i + 1) % images.length);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      {images.map((src, i) => (
        <div
          key={src + i}
          className={`bg-slide absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url('${src}')` }}
        />
      ))}
      <div className="absolute inset-0 bg-black/30" />

      {/* Controls overlay - pointer events enabled */}
      <div className="absolute inset-0 flex items-end justify-center p-6 pointer-events-auto z-20">
        <div className="w-full max-w-4xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              aria-label="Previous background"
              onClick={goPrev}
              className="bg-white/30 hover:bg-white/40 text-white rounded px-3 py-1 text-sm"
            >
              Prev
            </button>
            <button
              aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
              onClick={() => setIsPlaying((s) => !s)}
              className="bg-white/30 hover:bg-white/40 text-white rounded px-3 py-1 text-sm"
            >
              {isPlaying ? "Pause" : "Play"}
            </button>
            <button
              aria-label="Next background"
              onClick={goNext}
              className="bg-white/30 hover:bg-white/40 text-white rounded px-3 py-1 text-sm"
            >
              Next
            </button>
          </div>

          {/* Indicators */}
          <div className="flex items-center gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`w-3 h-3 rounded-full ${
                  i === index ? "bg-white" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
