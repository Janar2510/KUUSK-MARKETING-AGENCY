import React from 'react';
import { getDictionary } from '@/i18n/getDictionary';
import { type Locale, i18n } from '@/i18n/config';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { ServiceHero } from '@/components/ui/service-hero';
import { FaqAccordion } from '@/components/ui/faq-accordion';
import { TextReveal } from '@/components/ui/text-reveal';

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const safeLang = i18n.locales.includes(lang as Locale) ? (lang as Locale) : i18n.defaultLocale;
  const dict = await getDictionary(safeLang);
  const data = (dict.subpages as any)?.['kkk'];

  if (!data) return null;

  return (
    <>
      <ServiceHero 
        variableLines={[
          { text: "KÜSIMUSED", size: "xl", weight: "black" },
          { text: "VASTUSED", size: "lg", color: "gray" }
        ]}
        title={data.hero?.title || "KKK"} 
        subtitle={data.hero?.subtitle}
        imageSrc="/assets/images/web_design_abstract_1775727192066.png"
      />
      
      <Section variant="dark" className="pt-32 pb-48">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5">
               <TextReveal className="text-5xl md:text-7xl font-heading text-white uppercase italic leading-[0.85] sticky top-32 whitespace-pre-line">
                 {data.customSections?.sideText || "KÕIK,\nMIDA PEAD\nTEADMA."}
               </TextReveal>
            </div>
            
            <div className="lg:col-span-7">
               {data.items && (
                 <FaqAccordion items={data.items} />
               )}
            </div>
          </div>
        </Container>
      </Section>

      <Section variant="charcoal" className="border-t border-[#1F2937]">
        <Container className="py-20 text-center flex flex-col items-center gap-8">
           <h3 className="font-heading text-3xl text-white uppercase">{data.customSections?.noAnswer || "EI LEIDNUD VASTUST?"}</h3>
           <a href={`/${safeLang}/kontakt`} className="inline-block bg-[#DC2626] text-white px-10 py-5 font-heading text-xl uppercase hover:bg-white hover:text-black transition-all">
             {data.customSections?.askDirectly || "KÜSI MEILT OTSE ↗"}
           </a>
        </Container>
      </Section>
    </>
  );
}
