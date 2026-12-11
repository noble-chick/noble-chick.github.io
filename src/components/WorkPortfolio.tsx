import { useState } from 'react';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { workPortfolioEntries } from '@/data/workPortfolio';

export default function WorkPortfolio() {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleCard = (title: string) => {
    setExpandedCards((cards) => ({ ...cards, [title]: !cards[title] }));
  };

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
          {workPortfolioEntries.map((entry, index) => {
            const detailsId = `work-portfolio-details-${index}`;
            const isExpanded = Boolean(expandedCards[entry.title]);

            return (
              <Reveal key={entry.title} delay={index * 100} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-zinc-900 hover:shadow-xl hover:shadow-emerald-950/40">
                  <button
                    type="button"
                    onClick={() => toggleCard(entry.title)}
                    aria-expanded={isExpanded}
                    aria-controls={detailsId}
                    className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-400"
                  >
                    <div className="aspect-[4/3] overflow-hidden border-b border-zinc-800 bg-zinc-950">
                      <img
                        src={entry.image.src}
                        alt={entry.image.alt}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-6 pb-0">
                      <h3 className="text-xl font-semibold tracking-tight text-zinc-50">{entry.title}</h3>
                    </div>
                  </button>

                  {isExpanded && (
                    <div id={detailsId} className="flex flex-1 flex-col p-6 pt-5">
                      <div className="space-y-4 text-sm leading-relaxed text-zinc-400">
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
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={160}>
          <article className="mt-6 w-full rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition-colors duration-300 hover:border-zinc-700">
            <h3 className="text-xl font-semibold tracking-tight text-zinc-50">Emotional Intelligence Reflection</h3>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              During my OPS co-op, I was given additional responsibilities after a coworker left, while also receiving work from three different supervisors and managing my own tasks. I struggled to speak up because I did not want to complain. Eventually, I discussed the situation with my manager during a one-on-one. That conversation helped me understand that I need to consider my own capacity and comfort instead of automatically taking on everything. I learned that communicating my limits is part of being responsible at work.
            </p>
          </article>
        </Reveal>

        <Reveal delay={240}>
          <p className="mt-6 max-w-4xl border-l-2 border-emerald-500/60 pl-5 text-base italic leading-relaxed text-zinc-400">
            This placement has given me practical experience working with financial information and internal processes in a large public-sector organization. It has also helped me develop attention to detail, accountability and confidence in handling responsibilities independently.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
