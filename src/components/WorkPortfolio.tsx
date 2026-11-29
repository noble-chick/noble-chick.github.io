'use client'; // Keep this if you are using Next.js App Router

import { useState } from 'react';
import { FileCheck2, X } from 'lucide-react';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { workPortfolioEntries } from '@/data/workPortfolio';

export default function WorkPortfolio() {
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  return (
    <section
      id="work-portfolio"
      aria-labelledby="work-portfolio-heading"
      className="scroll-mt-20 border-t border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* ... Keep your existing SectionHeading and JPSSD intro card here ... */}

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {workPortfolioEntries.map((entry, index) => (
            <Reveal key={entry.title} delay={index * 80} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-zinc-900 hover:shadow-[0_0_32px_-6px_rgba(16,185,129,0.28)]">
                
                {/* Clickable Full Image */}
                <button
                  type="button"
                  onClick={() => setSelectedImage(entry.image)}
                  className="group relative w-full cursor-zoom-in overflow-hidden bg-zinc-950"
                  aria-label={`View full image for ${entry.title}`}
                >
                  <img
                    src={entry.image.src}
                    alt={entry.image.alt}
                    className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </button>

                {/* ... Keep the rest of your card text content here ... */}
              </article>
            </Reveal>
          ))}
        </div>

        {/* ... Keep your closing quote here ... */}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute right-6 top-6 rounded-full bg-zinc-800 p-2 text-zinc-200 hover:bg-zinc-700"
            aria-label="Close fullscreen image"
          >
            <X size={24} />
          </button>
          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[95vw] rounded-lg object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
