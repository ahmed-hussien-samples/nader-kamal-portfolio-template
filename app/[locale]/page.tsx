import Link from 'next/link';
import { Cta, ProjectCard, Quote, SectionHead, WorkRow } from '@/components/Bits';
import { asset } from '@/lib/asset';
import { numbers, projects, services, site, testimonials } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

const marquee = {
  en: ['Product design', 'Design systems', 'Front-end', 'Motion', 'Bilingual and RTL', 'Accessibility'],
  ar: ['تصميم منتجات', 'أنظمة تصميم', 'واجهات أمامية', 'حركة', 'ثنائي اللغة و RTL', 'إتاحة'],
};

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="top">
            <div>
              <span className="eyebrow">{ar ? 'بورتفوليو 2026' : 'Portfolio 2026'}</span>
              <h1>
                {ar ? (
                  <>
                    نادية <em>وارد</em>
                  </>
                ) : (
                  <>
                    Nadia <em>Ward</em>
                  </>
                )}
              </h1>
              <p className="lead">{site.line[locale]}</p>
              <div className="acts">
                <Link className="btn" href={`/${locale}/work`}>
                  {ar ? 'شاهد الأعمال' : 'See the work'}
                </Link>
                <Link className="btn line" href={`/${locale}/contact`}>
                  {ar ? 'تحدث معي' : 'Talk to me'}
                </Link>
              </div>
            </div>
            <div className="side">
              <img className="portrait" src={asset('/img/portrait.jpg')} alt={ar ? 'صورة نادية كمال' : 'Nadia Kamal'} />
              <div className="meta">
                <span>
                  <b>{site.role[locale]}</b>
                </span>
                <span>{site.where[locale]}</span>
                <span>{site.availability[locale]}</span>
                <a href={`mailto:${site.email}`} className="link" style={{ marginTop: 6 }}>
                  {site.email}
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[...marquee[locale], ...marquee[locale], ...marquee[locale], ...marquee[locale]].map((m, i) => (
              <span key={`${m}-${i}`}>{m}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="blk">
        <div className="wrap">
          <SectionHead
            eyebrow={ar ? 'أعمال مختارة' : 'Selected work'}
            title={ar ? 'مشاريع اخترتها' : 'Work I would show you first'}
            aside={ar ? 'أربع دراسات حالة كاملة، مع المشكلة والقرار والنتيجة.' : 'Four full case studies, with the problem, the decisions and the result.'}
          />
          <div className="worklist">
            {featured.map((p, i) => (
              <WorkRow key={p.slug} project={p} locale={locale} index={i} />
            ))}
          </div>
          <p style={{ marginTop: 24 }}>
            <Link className="link" href={`/${locale}/work`}>
              {ar ? 'كل الأعمال (6)' : 'All work (6)'}
            </Link>
          </p>
        </div>
      </section>

      <section className="blk tight">
        <div className="wrap">
          <div className="numbers">
            {numbers.map((n) => (
              <div className="num" key={n.label.en}>
                <strong>{n.value}</strong>
                <span>{n.label[locale]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="blk">
        <div className="wrap">
          <SectionHead
            eyebrow={ar ? 'الخدمات' : 'Services'}
            title={ar ? 'كيف يمكنني المساعدة' : 'How I can help'}
            aside={ar ? 'أربع طرق للعمل معي، بأسعار تبدأ من 2,400 جنيه إسترليني.' : 'Four ways to work together, from £2,400.'}
          />
          <div className="svc">
            {services.map((s, i) => (
              <div className="svcrow" key={s.slug}>
                <span className="n">{`0${i + 1}`}</span>
                <div>
                  <h3>
                    <Link href={`/${locale}/services`}>{s.title[locale]}</Link>
                  </h3>
                  <p>{s.text[locale]}</p>
                </div>
                <ul className="del">
                  {s.deliverables.slice(0, 3).map((d) => (
                    <li key={d.en}>{d[locale]}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="blk tight">
        <div className="wrap">
          <SectionHead eyebrow={ar ? 'العملاء' : 'Clients'} title={ar ? 'ما يقولونه' : 'What they say'} />
          <div className="quotes">
            {testimonials.slice(0, 3).map((q) => (
              <Quote key={q.name.en} quote={q} locale={locale} />
            ))}
          </div>
          <p style={{ marginTop: 22 }}>
            <Link className="link" href={`/${locale}/testimonials`}>
              {ar ? 'المزيد من الآراء' : 'More client notes'}
            </Link>
          </p>
        </div>
      </section>

      <section className="blk tight">
        <div className="wrap">
          <SectionHead eyebrow={ar ? 'أعمال أخرى' : 'Also'} title={ar ? 'مشاريع أصغر' : 'Smaller projects'} />
          <div className="pgrid">
            {rest.map((p) => (
              <ProjectCard key={p.slug} project={p} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <Cta locale={locale} />
    </>
  );
}
