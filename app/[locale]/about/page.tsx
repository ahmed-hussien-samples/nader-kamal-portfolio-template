import { Cta, SectionHead } from '@/components/Bits';
import { asset } from '@/lib/asset';
import { awards, experience, site, skills, tools } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata = { title: 'About' };

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';
  return (
    <>
      <section className="blk" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <div className="about">
            <div>
              <span className="eyebrow">{ar ? 'عني' : 'About'}</span>
              <h1>{ar ? 'مصمم يبني ما يصممه' : 'A designer who builds what he draws'}</h1>
              <p className="lead">{site.intro[locale]}</p>
              <p>
                {ar
                  ? 'بدأت كمطور واجهات ثم انتقلت إلى التصميم، ولهذا أعمل في المنطقتين: رسم الشاشة وقرار ما يحدث عند الضغط عليها. أفضل ما أفعله هو تقليل عدد الشاشات التي يحتاجها المنتج.'
                  : 'I started as a front-end developer and moved into design, which is why I work in both: drawing the screen and deciding what happens when you press it. My best work tends to remove screens rather than add them.'}
              </p>
              <p>
                {ar
                  ? 'أعمل من لندن، غالباً مع فريق واحد في المرة. أقضي أول أسبوع في الأسئلة، وأفضّل النموذج القابل للتجربة على العرض التقديمي.'
                  : 'I work from London, usually with one team at a time. The first week is for questions, and I would rather show a working prototype than a deck.'}
              </p>
            </div>
            <img className="portrait" src={asset('/img/portrait.jpg')} alt={ar ? 'نادية كمال' : 'Nadia Kamal'} />
          </div>
        </div>
      </section>

      <section className="blk">
        <div className="wrap">
          <SectionHead eyebrow={ar ? 'المسار' : 'Path'} title={ar ? 'أين عملت' : 'Where I have worked'} />
          <ol className="tl wide">
            {experience.map((e) => (
              <li key={e.when.en}>
                <span className="n">{e.when[locale]}</span>
                <div>
                  <h3>{e.role[locale]}</h3>
                  <p className="where">{e.where[locale]}</p>
                  <p>{e.text[locale]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="blk tight">
        <div className="wrap">
          <SectionHead eyebrow={ar ? 'المهارات' : 'Skills'} title={ar ? 'ما أفعله بنفسي' : 'What I do myself'} />
          <div className="skillgrid">
            {skills.map((s) => (
              <div key={s.group.en}>
                <h3>{s.group[locale]}</h3>
                <ul>
                  {s.items.map((i) => (
                    <li key={i.en}>{i[locale]}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="chips" style={{ marginTop: 28 }}>
            {tools.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="blk tight">
        <div className="wrap">
          <SectionHead eyebrow={ar ? 'جوائز' : 'Awards'} title={ar ? 'إشارات وتقديرات' : 'Mentions and awards'} />
          <ul className="awards">
            {awards.map((a) => (
              <li key={a.title.en}>
                <span className="yr">{a.year}</span>
                <span>{a.title[locale]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta locale={locale} />
    </>
  );
}
