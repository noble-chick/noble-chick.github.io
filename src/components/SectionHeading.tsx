interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  nowrapTitle?: boolean;
  nowrapDescription?: boolean;
}

export default function SectionHeading({ id, eyebrow, title, description, nowrapTitle, nowrapDescription }: SectionHeadingProps) {
  return (
    <div className={nowrapTitle || nowrapDescription ? 'max-w-none' : 'max-w-2xl'}>
      <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">{eyebrow}</p>
      <h2 id={`${id}-heading`} className={`mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl ${nowrapTitle ? 'whitespace-nowrap' : ''}`}>
        {title}
      </h2>
      {description && <p className={`mt-4 text-base leading-relaxed text-zinc-400 ${nowrapDescription ? 'whitespace-nowrap' : ''}`}>{description}</p>}
    </div>
  );
}
