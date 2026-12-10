import { WorkGrid } from '@/components/WorkGrid';
import { Cta, SectionHead } from '@/components/Bits';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata = { title: 'Work' };

export default async function WorkIndex({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';
  return (
    <>
      <section className="blk" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <SectionHead
            eyebrow={ar ? 'الأعمال' : 'Work'}
            title={ar ? 'ستة مشاريع، بالتفصيل' : 'Six projects, in detail'}
            aside={
              ar
                ? 'كل مشروع بصفحة كاملة: المشكلة، القرارات، ما تغيّر بعد الإطلاق.'
                : 'Each one has a full page: the problem, the decisions, what changed after launch.'
            }
          />
          <WorkGrid locale={locale} />
        </div>
      </section>
      <Cta locale={locale} />
    </>
  );
}
