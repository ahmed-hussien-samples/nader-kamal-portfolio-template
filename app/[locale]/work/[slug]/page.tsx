import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Cta, NextProject, SectionHead } from '@/components/Bits';
import { asset } from '@/lib/asset';
import { projects } from '@/lib/content';
import { isLocale, locales, type Locale } from '@/lib/i18n';

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project ? project.name : 'Work', description: project?.summary[isLocale(locale) ? locale : 'en'] };
}

export default async function CaseStudy({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const facts = [
    { k: ar ? 'العميل' : 'Client', v: project.client[locale] },
    { k: ar ? 'دوري' : 'Role', v: project.role[locale] },
    { k: ar ? 'الفريق' : 'Team', v: project.team[locale] },
    { k: ar ? 'المدة' : 'Timeline', v: project.timeline[locale] },
    { k: ar ? 'السنة' : 'Year', v: project.year },
  ];

  return (
    <>
      <section className="blk" style={{ paddingTop: 44, paddingBottom: 0 }}>
        <div className="wrap">
          <Link className="link" href={`/${locale}/work`}>
            {ar ? '→ كل الأعمال' : '← All work'}
          </Link>
          <div className="phead">
            <span className="eyebrow">
              {project.tags.map((t) => t[locale]).join(' · ')} · {project.year}
            </span>
            <h1>{project.name}</h1>
            <p className="lead">{project.summary[locale]}</p>
          </div>
          <dl className="facts">
            {facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="blk tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <figure className="figure">
            <img src={asset(project.cover)} alt={project.name} />
          </figure>
        </div>
      </section>

      <section className="blk">
        <div className="wrap case">
          <div>
            <span className="eyebrow">{ar ? 'المشكلة' : 'The problem'}</span>
            <h2>{ar ? 'ما كان يحدث' : 'What was going on'}</h2>
            <p>{project.problem[locale]}</p>
          </div>
          <div>
            <span className="eyebrow">{ar ? 'الطريقة' : 'The approach'}</span>
            <h2>{ar ? 'كيف عملت' : 'How I worked'}</h2>
            <ol className="tl">
              {project.approach.map((step, i) => (
                <li key={step.title.en}>
                  <span className="n">{`0${i + 1}`}</span>
                  <div>
                    <h3>{step.title[locale]}</h3>
                    <p>{step.text[locale]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="blk tight">
        <div className="wrap">
          <div className="gal">
            {project.gallery.map((g) => (
              <figure key={g.src}>
                <img src={asset(g.src)} alt={g.alt[locale]} loading="lazy" />
                <figcaption>{g.alt[locale]}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="blk tight">
        <div className="wrap">
          <SectionHead eyebrow={ar ? 'النتيجة' : 'The result'} title={ar ? 'ما تغيّر بعد الإطلاق' : 'What changed after launch'} />
          <div className="numbers">
            {project.outcome.map((o) => (
              <div className="num" key={o.label.en}>
                <strong>{o.value}</strong>
                <span>{o.label[locale]}</span>
              </div>
            ))}
          </div>
          {project.quote ? (
            <div className="quote" style={{ marginTop: 34 }}>
              <blockquote>&ldquo;{project.quote.text[locale]}&rdquo;</blockquote>
              <p className="who">{project.quote.who[locale]}</p>
            </div>
          ) : null}
        </div>
      </section>

      <NextProject current={project.slug} locale={locale} />
      <Cta locale={locale} />
    </>
  );
}
