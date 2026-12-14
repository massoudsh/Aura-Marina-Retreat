'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { t } from '@/lib/utils';
import { farmCopy, farmLinks } from '@/src/pages/farm.content';
import type { Locale } from '@/types';
import './page.css';

export default function BookPage({ params: { locale } }: { params: { locale: Locale } }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus('sending');
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(data.get('name') ?? '').trim(),
          email: data.get('email'),
          message: String(data.get('message') ?? '').trim(),
          experience: farmCopy.label[locale],
          date: '',
          groupSize: '',
          locale,
        }),
      });
      if (!response.ok) throw new Error('Enquiry submission failed');
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="container-site max-w-2xl pb-20 pt-32">
      <Link href={farmLinks[locale].home} className="inline-flex min-h-11 items-center underline">{farmCopy.plan[locale]}</Link>
      <h1 className="mb-4 mt-4 max-w-none font-display text-display-md font-light">{farmCopy.enquiry[locale]}</h1>
      <p className="mb-8 text-soul/80">{farmCopy.enquiryNote[locale]}</p>
      {status === 'sent' ? (
        <p role="status" className="rounded-lg border border-soul/20 bg-white p-5">{t(locale, {
          en: 'Thanks for your interest. No date has been reserved.',
          es: 'Gracias por tu interés. No se ha reservado ninguna fecha.',
          fa: 'از توجه شما سپاسگزاریم. هیچ تاریخی رزرو نشده است.',
        })}</p>
      ) : (
        <form onSubmit={submit} className="space-y-5" aria-busy={status === 'sending'}>
          <label className="block">
            {t(locale, { en: 'Name', es: 'Nombre', fa: 'نام' })}
            <input name="name" autoComplete="name" minLength={2} maxLength={100} required className="input mt-2 w-full" />
          </label>
          <label className="block">
            {t(locale, { en: 'Email', es: 'Correo electrónico', fa: 'ایمیل' })}
            <input name="email" autoComplete="email" type="email" dir="ltr" maxLength={254} required className="input mt-2 w-full" />
          </label>
          <label className="block">
            {t(locale, { en: 'What would you like to know?', es: '¿Qué te gustaría saber?', fa: 'دوست دارید چه بدانید؟' })}
            <textarea name="message" rows={5} maxLength={2000} required className="input mt-2 w-full" />
          </label>
          {status === 'error' && <p role="alert">{t(locale, { en: 'We couldn’t send your enquiry. Please try again.', es: 'No pudimos enviar tu consulta. Inténtalo de nuevo.', fa: 'ارسال پیام ممکن نشد. لطفاً دوباره تلاش کنید.' })}</p>}
          <button type="submit" disabled={status === 'sending'} className="btn btn-primary min-h-11 disabled:opacity-60">
            {status === 'sending' ? t(locale, { en: 'Sending…', es: 'Enviando…', fa: 'در حال ارسال…' }) : t(locale, { en: 'Send enquiry', es: 'Enviar consulta', fa: 'ارسال پرس‌وجو' })}
          </button>
        </form>
      )}
    </section>
  );
}
