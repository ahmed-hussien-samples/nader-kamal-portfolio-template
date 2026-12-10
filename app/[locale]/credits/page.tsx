import { SectionHead } from '@/components/Bits';
import { credits, faqs } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata = { title: 'Credits' };

export default async function Credits({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';
  const note = faqs[faqs.length - 1];
  return (
    <section className="blk" style={{ paddingTop: 56 }}>
      <div className="wrap">
        <SectionHead
          eyebrow={ar ? 'المصادر' : 'Credits'}
          title={ar ? 'من أين جاءت المواد' : 'Where the material came from'}
          aside={ar ? 'هذا القالب تجريبي. لا شيء فيه يمثل شخصاً حقيقياً.' : 'This is a sample template. Nothing in it represents a real person.'}
        />
        <p style={{ maxWidth: '62ch', marginBottom: 30 }}>{note.a[locale]}</p>
        <ul className="credits">
          {credits.map((c) => (
            <li key={c.file}>
              <code>{c.file}</code>
              <span>{c.title}</span>
              <span>{c.author}</span>
              <a href={c.url} target="_blank" rel="noreferrer">
                {c.license}
              </a>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: 30, fontSize: 14, color: 'var(--ink-soft)' }}>
          {ar ? 'الخطوط: Syne و Epilogue و Alexandria من Google Fonts.' : 'Typefaces: Syne, Epilogue and Alexandria from Google Fonts.'}
        </p>
      </div>
    </section>
  );
}
