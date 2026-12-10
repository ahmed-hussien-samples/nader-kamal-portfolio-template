'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { LocaleSwitch } from '@/components/LocaleSwitch';
import { ThemeToggle } from '@/components/ThemeToggle';
import type { Bi, Locale } from '@/lib/i18n';

const t = (v: Bi, locale: Locale) => v[locale];

export function Header({
  locale,
  nav,
  name,
  role,
  availability,
}: {
  locale: Locale;
  nav: { href: string; label: Bi }[];
  name: string;
  role: Bi;
  availability: Bi;
}) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const link = (href: string) => `/${locale}${href}`;
  const active = (href: string) => pathname === link(href) || pathname.startsWith(`${link(href)}/`);

  return (
    <header className="head">
      <div className="wrap bar">
        <Link href={`/${locale}`} className="brand" onClick={() => setOpen(false)}>
          <span className="mono">EW</span>
          <span>
            <span className="nm">{name}</span>
            <span className="rl">{t(role, locale)}</span>
          </span>
        </Link>

        <nav aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={link(item.href)} data-active={active(item.href)}>
              {t(item.label, locale)}
            </Link>
          ))}
        </nav>

        <div className="headtools">
          <span className="avail">
            <i />
            {t(availability, locale)}
          </span>
          <ThemeToggle dark={locale === 'ar' ? 'ليلي' : 'Dark'} light={locale === 'ar' ? 'نهاري' : 'Light'} />
          <LocaleSwitch locale={locale} label={locale === 'en' ? 'ع' : 'EN'} />
          <button type="button" className="tool burger" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open && (
        <div className="sheet">
          {nav.map((item) => (
            <Link key={item.href} href={link(item.href)} onClick={() => setOpen(false)}>
              {t(item.label, locale)}
              <span style={{ fontSize: 12, color: 'var(--ink-soft)' }}>0{nav.indexOf(item) + 1}</span>
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
