
import { FileCheck2 } from 'lucide-react';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { workPortfolioEntries } from '@/data/workPortfolio';

export default function WorkPortfolio() {
  return (
    <section
      id="work-portfolio"
      aria-labelledby="work-portfolio-heading"
      className="scroll-mt-20 border-t border-zinc-800/80 py-20 sm:py-28"
    >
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
            <p className="text-sm font-medium text-zinc-500">
              September 2026 – Present
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50">
              Ontario Public Service — Justice and Public Safety Solutions
              Division (JPSSD)
            </h3>
            <p className="mt-2 text-base font-medium text-emerald-400">
              Business Finance Co-op
            </p>
            <p className="mt-5 max-w-4xl text-base leading-relaxed text-zinc-400">
              During my co-op placement with Justice and Public Safety
              Solutions Division (JPSSD), I support financial operations across
              multiple branches. My work involves reviewing financial
              information, preparing reports, monitoring budgets and assisting
              with financial processes. I have also looked for ways to improve
              routine tasks through automation. This experience has helped me
              understand how financial information supports planning,
              accountability and operational decisions within the public
              sector.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {workPortfolioEntries.map((entry, index) => (
            <Reveal
              key={entry.title}
              delay={index * 80}
              className="h-full"
            >
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-zinc-900 hover:shadow-[0_0_32px_-6px_rgba(16,185,129,0.28)]">

                <img
                  src={entry.image.src}
                  alt={entry.image.alt}
                  className="aspect-video w-full object-cover"
                  loading="lazy"
                />

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                    <FileCheck2 size={20} aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-zinc-50">
                    {entry.title}
                  </h3>

                  <div className="mt-6 space-y-5 text-sm leading-relaxed text-zinc-400">
                    <div>
                      <p className="font-semibold text-zinc-200">
                        What I did
                      </p>
                      <p className="mt-1">{entry.whatIDid}</p>
                    </div>

                    <div>
                      <p className="font-semibold text-zinc-200">Result</p>
                      <p className="mt-1">{entry.result}</p>
                    </div>

                    <div>
                      <p className="font-semibold text-zinc-200">
                        What I learned
                      </p>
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
            This placement has given me practical experience working with
            financial information and internal processes in a large
            public-sector organization. It has also helped me develop attention
            to detail, accountability and confidence in handling
            responsibilities independently.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
