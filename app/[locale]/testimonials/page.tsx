import Link from 'next/link';
import { Cta, Quote, SectionHead } from '@/components/Bits';
import { testimonials } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata = { title: 'Clients' };

export default async function Testimonials({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';
  return (
    <>
      <section className="blk" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <SectionHead
            eyebrow={ar ? 'العملاء' : 'Clients'}
            title={ar ? 'ست ملاحظات من الفرق التي عملت معها' : 'Six notes from the teams I worked with'}
            aside={
              ar
                ? 'مكتوبة بعد الإطلاق، وليست شهادات مطلوبة مقدماً. الأسماء والمشاريع جزء من هذا القالب التجريبي.'
                : 'Written after launch, not collected up front. The names and projects are part of this sample template.'
            }
          />
          <div className="quotes">
            {testimonials.map((q) => (
              <Quote key={q.name.en} quote={q} locale={locale} />
            ))}
          </div>
          <p style={{ marginTop: 28 }}>
            <Link className="link" href={`/${locale}/work`}>
              {ar ? 'اقرأ دراسات الحالة' : 'Read the case studies'}
            </Link>
          </p>
        </div>
      </section>
      <Cta locale={locale} />
    </>
  );
}
