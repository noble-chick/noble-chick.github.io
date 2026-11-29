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
import { FileCheck2 } from 'lucide-react';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { workPortfolioEntries } from '@/data/workPortfolio';

export default function WorkPortfolio() {
  return (
    <section id="work-portfolio" aria-labelledby="work-portfolio-heading" className="scroll-mt-20 border-t border-zinc-800/80 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            id="work-portfolio"
            eyebrow="Work portfolio"
            title="Learning through public-sector finance"
            description="A closer look at the work, skills and professional growth from my co-op placement."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-12 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
            <p className="text-sm font-medium text-zinc-500">September 2026 – Present</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50">
              Ontario Public Service — Justice and Public Safety Solutions Division (JPSSD)
            </h3>
            <p className="mt-2 text-base font-medium text-emerald-400">Business Finance Co-op</p>
            <p className="mt-5 max-w-4xl text-base leading-relaxed text-zinc-400">
              During my co-op placement with Justice and Public Safety Solutions Division (JPSSD), I support financial operations across multiple branches. My work involves reviewing financial information, preparing reports, monitoring budgets and assisting with financial processes. I have also looked for ways to improve routine tasks through automation. This experience has helped me understand how financial information supports planning, accountability and operational decisions within the public sector.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {workPortfolioEntries.map((entry, index) => (
            <Reveal key={entry.title} delay={index * 100} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-zinc-900 hover:shadow-xl hover:shadow-emerald-950/40">

                <div className="aspect-video overflow-hidden border-b border-zinc-800 bg-zinc-950">
                  <img
                    src={entry.image.src}
                    alt={entry.image.alt}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                    <FileCheck2 size={20} aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-zinc-50">
                    {entry.title}
                  </h3>

                  <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-400">
                    <div>
                      <p className="font-semibold text-zinc-200">What I did</p>
                      <p className="mt-1">{entry.whatIDid}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-zinc-200">Result</p>
                      <p className="mt-1">{entry.result}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-zinc-200">What I learned</p>
                      <p className="mt-1">{entry.whatILearned}</p>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <p className="mt-8 max-w-4xl border-l-2 border-emerald-500/60 pl-5 text-base italic leading-relaxed text-zinc-400">
            This placement has given me practical experience working with financial information and internal processes in a large public-sector organization. It has also helped me develop attention to detail, accountability and confidence in handling responsibilities independently.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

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
