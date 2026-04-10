import React from 'react';
import { getDictionary } from '@/i18n/getDictionary';
import { type Locale, i18n } from '@/i18n/config';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { ServiceHero } from '@/components/ui/service-hero';
import { ProcessCards } from '@/components/ui/process-cards';
import { DiagonalDivider } from '@/components/ui/diagonal-divider';
import { TextReveal } from '@/components/ui/text-reveal';
import Link from 'next/link';

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const safeLang = i18n.locales.includes(lang as Locale) ? (lang as Locale) : i18n.defaultLocale;
  const dict = await getDictionary(safeLang);
  const data = (dict.subpages as any)?.['sundmused'];

  if (!data) return null;

  return (
    <>
      <ServiceHero 
        variant="3d"
        title={data.hero?.title || "SÜNDMUSED"} 
        subtitle={data.hero?.subtitle}
        imageSrc="/assets/images/events_production_1775727251946.png"
      />
      
      <DiagonalDivider direction="down" color="#DC2626" />

      <Section variant="charcoal" className="pt-40">
        <Container>
          <div className="flex flex-col gap-8 mb-24 max-w-4xl">
             <TextReveal className="text-6xl md:text-9xl font-heading text-white leading-[0.8] uppercase whitespace-pre-line">
               {data.customSections?.mainSlogan || "LOOME ELAMUSI.\nMIS JÄÄVAD\nMEELDE."}
             </TextReveal>
             <p className="text-[#DC2626] font-bold text-xl uppercase tracking-widest leading-relaxed">
               {data.customSections?.lead || data.hero?.lead || "Me ei korralda lihtsalt peatusi. Me loome atmosfääri, mis jääb osalejate mällu aastateks."}
             </p>
          </div>

          {Array.isArray(data.process) && data.process.length > 0 && (
            <div className="mt-32">
              <ProcessCards items={data.process} />
            </div>
          )}
        </Container>
      </Section>

      <Section variant="dark" className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
           <img 
            src="/assets/images/events_production_1775727251946.png" 
            alt="" 
            className="w-full h-full object-cover scale-150 transition-transform duration-700"
           />
        </div>
        <Container className="relative z-10 py-32">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <h3 className="font-heading text-5xl md:text-8xl text-white uppercase italic leading-none mb-8">
                  {data.customSections?.prodLabel || "STRATEEGILINE PRODUKTSIOON."}
                </h3>
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-[#FAFAFA] text-lg font-medium uppercase tracking-widest leading-relaxed">
                  {data.customSections?.prodDesc || "Valgusest kavadeni — iga element on orkestreeritud toetama teie brändi sõnumit ja eesmärke."}
                </p>
                <Link 
                  href={`/${safeLang}/kontakt`} 
                  className="w-fit font-heading text-2xl text-[#DC2626] border-b border-[#DC2626] pb-1 hover:text-white transition-colors"
                >
                  {data.customSections?.cta || "PLANEERI SÜNDMUS ↗"}
                </Link>
              </div>
           </div>
        </Container>
      </Section>
    </>
  );
}
