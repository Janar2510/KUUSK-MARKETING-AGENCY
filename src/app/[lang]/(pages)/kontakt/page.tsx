import React from 'react';
import { getDictionary } from '@/i18n/getDictionary';
import { type Locale, i18n } from '@/i18n/config';
import { ContactForm } from '@/components/ui/contact-form';
import { ServiceHero } from '@/components/ui/service-hero';

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const safeLang = i18n.locales.includes(lang as Locale) ? (lang as Locale) : i18n.defaultLocale;
  const dict = await getDictionary(safeLang);
  const data = (dict.subpages as any)?.['kontakt'];

  if (!data) return null;

  return (
    <>
      {/* Hero section — full-screen image background */}
      <ServiceHero
        title={data.hero?.title || 'CONTACT'}
        subtitle={data.hero?.subtitle}
        imageSrc="/images/kontakt/IMG_8230.JPG"
        dark={true}
      />

      {/* Brutalist contact form */}
      <ContactForm />
    </>
  );
}
