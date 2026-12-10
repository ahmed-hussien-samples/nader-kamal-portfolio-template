import { Cta, SectionHead } from '@/components/Bits';
import { faqs, process, services } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata = { title: 'Services' };

export default async function Services({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';
  return (
    <>
      <section className="blk" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <SectionHead
            eyebrow={ar ? 'الخدمات' : 'Services'}
            title={ar ? 'أربع طرق للعمل معي' : 'Four ways to work together'}
            aside={
              ar
                ? 'كل خدمة بسعر واضح ومدة واضحة. لا مفاجآت في الفاتورة.'
                : 'Each one has a clear price and a clear timeline. No surprises on the invoice.'
            }
          />
          <div className="svc">
            {services.map((s, i) => (
              <article className="svcrow" key={s.slug}>
                <span className="n">{`0${i + 1}`}</span>
                <div>
                  <h3>{s.title[locale]}</h3>
                  <p>{s.intro[locale]}</p>
                  <div className="rate">
                    <span>
                      <b>{s.from[locale]}</b>
                      <em>{s.timeline[locale]}</em>
                    </span>
                  </div>
                </div>
                <ul className="del">
                  {s.deliverables.map((d) => (
                    <li key={d.en}>{d[locale]}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="blk tight">
        <div className="wrap">
          <SectionHead eyebrow={ar ? 'الطريقة' : 'Process'} title={ar ? 'كيف يسير المشروع' : 'How a project runs'} />
          <ol className="tl wide">
            {process.map((p, i) => (
              <li key={p.title.en}>
                <span className="n">{`0${i + 1}`}</span>
                <div>
                  <h3>{p.title[locale]}</h3>
                  <p>{p.text[locale]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="blk tight">
        <div className="wrap">
          <SectionHead eyebrow={ar ? 'أسئلة' : 'FAQ'} title={ar ? 'أسئلة متكررة' : 'Questions people ask'} />
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q.en}>
                <summary>{f.q[locale]}</summary>
                <p>{f.a[locale]}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Cta locale={locale} />
    </>
  );
}
