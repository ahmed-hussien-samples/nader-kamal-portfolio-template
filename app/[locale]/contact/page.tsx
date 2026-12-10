import { SectionHead } from '@/components/Bits';
import { ContactForm } from '@/components/ContactForm';
import { faqs, site } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata = { title: 'Contact' };

export default async function Contact({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';
  return (
    <>
      <section className="blk" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <div className="contactgrid">
            <div>
              <span className="eyebrow">{ar ? 'تواصل' : 'Contact'}</span>
              <h1>{ar ? 'أخبرني عن المشروع' : 'Tell me about the project'}</h1>
              <p className="lead">
                {ar
                  ? 'أفضل رسالة تصف المشكلة والموعد النهائي ومن سيبني. أرد في يوم عمل.'
                  : 'The best messages describe the problem, the deadline, and who builds it. I reply within a working day.'}
              </p>
              <dl className="details">
                <div>
                  <dt>{ar ? 'البريد' : 'Email'}</dt>
                  <dd>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>{ar ? 'الهاتف' : 'Phone'}</dt>
                  <dd dir="ltr">{site.phone}</dd>
                </div>
                <div>
                  <dt>{ar ? 'المكان' : 'Where'}</dt>
                  <dd>{site.where[locale]}</dd>
                </div>
                <div>
                  <dt>{ar ? 'الإتاحة' : 'Availability'}</dt>
                  <dd>{site.availability[locale]}</dd>
                </div>
              </dl>
              <div className="chips" style={{ marginTop: 22 }}>
                {site.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
            <ContactForm locale={locale} />
          </div>
        </div>
      </section>

      <section className="blk tight">
        <div className="wrap">
          <SectionHead eyebrow={ar ? 'قبل أن ترسل' : 'Before you send'} title={ar ? 'أسئلة سريعة' : 'Quick answers'} />
          <div className="faq">
            {faqs.slice(0, 4).map((f) => (
              <details key={f.q.en}>
                <summary>{f.q[locale]}</summary>
                <p>{f.a[locale]}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
