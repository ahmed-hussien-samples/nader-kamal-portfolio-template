'use client';

import { useState } from 'react';
import { services } from '@/lib/content';
import type { Locale } from '@/lib/i18n';

export function ContactForm({ locale }: { locale: Locale }) {
  const [sent, setSent] = useState(false);
  const ar = locale === 'ar';
  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      {sent ? (
        <p className="ok">
          {ar
            ? 'شكراً. هذا نموذج تجريبي ولا يرسل شيئاً. نادية الحقيقي كان سيرد في يوم عمل.'
            : 'Thanks. This is a sample form and nothing was sent. The real Nadia would reply within a working day.'}
        </p>
      ) : null}
      <div className="fgrid">
        <div className="f">
          <label htmlFor="name">{ar ? 'الاسم' : 'Name'}</label>
          <input id="name" name="name" required />
        </div>
        <div className="f">
          <label htmlFor="email">{ar ? 'البريد الإلكتروني' : 'Email'}</label>
          <input id="email" name="email" type="email" required />
        </div>
        <div className="f">
          <label htmlFor="company">{ar ? 'الشركة أو المنتج' : 'Company or product'}</label>
          <input id="company" name="company" />
        </div>
        <div className="f">
          <label htmlFor="budget">{ar ? 'الميزانية' : 'Budget'}</label>
          <select id="budget" name="budget" defaultValue="">
            <option value="">{ar ? 'غير محدد' : 'Not sure yet'}</option>
            <option>{ar ? 'أقل من 5,000' : 'Under £5,000'}</option>
            <option>{ar ? '5,000 إلى 12,000' : '£5,000 - £12,000'}</option>
            <option>{ar ? '12,000 إلى 25,000' : '£12,000 - £25,000'}</option>
            <option>{ar ? 'أكثر من 25,000' : '£25,000+'}</option>
          </select>
        </div>
        <div className="f full">
          <label htmlFor="need">{ar ? 'ما تحتاجه' : 'What you need'}</label>
          <select id="need" name="need" defaultValue="">
            <option value="">{ar ? 'اختر' : 'Select a service'}</option>
            {services.map((s) => (
              <option key={s.slug}>{s.title[locale]}</option>
            ))}
          </select>
        </div>
        <div className="f full">
          <label htmlFor="message">{ar ? 'عن المشروع' : 'About the project'}</label>
          <textarea
            id="message"
            name="message"
            placeholder={ar ? 'المشكلة، الموعد النهائي، ومن سيبني...' : 'The problem, the deadline, and who builds it...'}
          />
        </div>
      </div>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginTop: 22, flexWrap: 'wrap' }}>
        <button className="btn" type="submit">
          {ar ? 'أرسل' : 'Send message'}
        </button>
        <span className="eyebrow">{ar ? 'نموذج تجريبي' : 'Sample form'}</span>
      </div>
    </form>
  );
}
