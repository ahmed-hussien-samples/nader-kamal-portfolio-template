'use client';

import { useMemo, useState } from 'react';
import { ProjectCard } from '@/components/Bits';
import { projects } from '@/lib/content';
import type { Locale } from '@/lib/i18n';

export function WorkGrid({ locale }: { locale: Locale }) {
  const all = locale === 'ar' ? 'الكل' : 'All';
  const tags = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => set.add(t[locale])));
    return [all, ...Array.from(set)];
  }, [locale, all]);
  const [on, setOn] = useState(all);
  const shown = on === all ? projects : projects.filter((p) => p.tags.some((t) => t[locale] === on));

  return (
    <>
      <div className="filters">
        {tags.map((tag) => (
          <button key={tag} type="button" data-on={tag === on} onClick={() => setOn(tag)}>
            {tag}
          </button>
        ))}
      </div>
      <div className="pgrid">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} locale={locale} />
        ))}
      </div>
    </>
  );
}
