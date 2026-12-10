import Link from 'next/link';
import { credits } from '@/lib/content';
import { site } from '@/lib/content';
import type { Locale } from '@/lib/i18n';

export function Footer({ locale }: { locale: Locale }) {
  const l = (href: string) => `/${locale}${href}`;
  const ar = locale === 'ar';
  return (
    <footer className="foot">
      <div className="wrap">
        <p className="big">{ar ? site.nameAr : site.name}</p>
        <div className="cols">
          <div>
            <h4>{ar ? 'تواصل' : 'Contact'}</h4>
            <ul>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li dir="ltr">{site.phone}</li>
              <li>{site.where[locale]}</li>
            </ul>
          </div>
          <div>
            <h4>{ar ? 'الصفحات' : 'Pages'}</h4>
            <ul>
              {site.nav.map((n) => (
                <li key={n.href}>
                  <Link href={l(n.href)}>{n.label[locale]}</Link>
                </li>
              ))}
              <li>
                <Link href={l('/credits')}>{ar ? 'المصادر' : 'Credits'}</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>{ar ? 'في أماكن أخرى' : 'Elsewhere'}</h4>
            <ul>
              {site.socials.slice(1).map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="base">
          <span>
            {ar
              ? 'قالب بورتفوليو تجريبي. نادية كمال وكل المشاريع والأرقام خيالية.'
              : 'Sample portfolio template. Nadia Kamal, the projects and the numbers are fictional.'}
          </span>
          <span>
            {credits.length} {ar ? 'مصدر' : 'credits'} · {new Date().getFullYear()}
          </span>
        </div>
      </div>
    </footer>
  );
}
