import Link from 'next/link';
import { asset } from '@/lib/asset';
import { projects, testimonials, type Project } from '@/lib/content';
import type { Locale } from '@/lib/i18n';

export function SectionHead({ eyebrow, title, aside }: { eyebrow: string; title: string; aside?: string }) {
  return (
    <div className="shead">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {aside ? <p className="aside">{aside}</p> : null}
    </div>
  );
}

export function WorkRow({ project, locale, index }: { project: Project; locale: Locale; index: number }) {
  return (
    <Link className="wrow" href={`/${locale}/work/${project.slug}`}>
      <span className="idx">{String(index + 1).padStart(2, '0')}</span>
      <img className="th" src={asset(project.cover)} alt={project.name} loading="lazy" />
      <div>
        <h3>{project.name}</h3>
        <div className="tags">
          {project.tags.map((tag) => (
            <span key={tag.en}>{tag[locale]}</span>
          ))}
        </div>
      </div>
      <span className="yr">{project.year}</span>
    </Link>
  );
}

export function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <Link className="pcard" href={`/${locale}/work/${project.slug}`}>
      <div className="shot">
        <img src={asset(project.cover)} alt={project.name} loading="lazy" />
      </div>
      <h3>{project.name}</h3>
      <p>{project.summary[locale]}</p>
      <div className="meta">
        <span>{project.client[locale]}</span>
        <span>·</span>
        <span>{project.year}</span>
      </div>
    </Link>
  );
}

export function Quote({ quote, locale }: { quote: (typeof testimonials)[number]; locale: Locale }) {
  return (
    <div className="quote">
      <blockquote>&ldquo;{quote.quote[locale]}&rdquo;</blockquote>
      <p className="who">
        <b>{quote.name[locale]}</b>
        {quote.role[locale]}, {quote.company}
      </p>
    </div>
  );
}

export function Cta({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';
  return (
    <section className="cta">
      <div className="wrap in">
        <div>
          <h2>{ar ? 'هل لديك منتج يحتاج إلى واجهة أفضل؟' : 'Got a product that needs a better interface?'}</h2>
          <p>
            {ar
              ? 'أعمل مع فريق واحد في المرة. أخبرني بالمشكلة والموعد النهائي وأرد في يوم عمل.'
              : 'I take one team at a time. Tell me the problem and the deadline and I reply within a working day.'}
          </p>
        </div>
        <Link className="btn" href={`/${locale}/contact`}>
          {ar ? 'ابدأ محادثة' : 'Start a conversation'}
        </Link>
      </div>
    </section>
  );
}

export function NextProject({ current, locale }: { current: string; locale: Locale }) {
  const idx = projects.findIndex((p) => p.slug === current);
  const next = projects[(idx + 1) % projects.length];
  return (
    <section className="blk tight">
      <div className="wrap">
        <SectionHead eyebrow={locale === 'ar' ? 'التالي' : 'Next'} title={next.name} />
        <Link className="pcard" href={`/${locale}/work/${next.slug}`} style={{ display: 'inline-block', width: '100%' }}>
          <div className="shot">
            <img src={asset(next.cover)} alt={next.name} loading="lazy" />
          </div>
          <p style={{ marginTop: 12 }}>{next.summary[locale]}</p>
        </Link>
      </div>
    </section>
  );
}
