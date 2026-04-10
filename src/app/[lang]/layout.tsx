import React from 'react';
import type { Metadata } from 'next';
import { Bebas_Neue, Inter } from 'next/font/google';
import { DictionaryProvider } from '@/components/providers/dictionary-provider';
import { getDictionary } from '@/i18n/getDictionary';
import { type Locale, i18n } from '@/i18n/config';
import { SmoothScrollProvider } from '@/components/ui/smooth-scroll-provider';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import '@/app/globals.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-heading',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: '6K Marketing Agency',
  description: 'BE THE BRAND THEY REMEMBER. We craft systems that grow your sales and image.',
};

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang = i18n.locales.includes(lang as Locale) ? (lang as Locale) : i18n.defaultLocale;
  const dictionary = await getDictionary(safeLang);

  return (
    <html lang={safeLang} className={`${bebasNeue.variable} ${inter.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        <SmoothScrollProvider>
          <DictionaryProvider dictionary={dictionary}>
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </DictionaryProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
