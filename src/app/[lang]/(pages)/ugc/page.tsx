import React from 'react';
import { getDictionary } from '@/i18n/getDictionary';
import { type Locale, i18n } from '@/i18n/config';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { ServiceHero } from '@/components/ui/service-hero';
import { ProcessCards } from '@/components/ui/process-cards';
import { BentoGrid } from '@/components/ui/bento-grid';
import { TextReveal } from '@/components/ui/text-reveal';

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const safeLang = i18n.locales.includes(lang as Locale) ? (lang as Locale) : i18n.defaultLocale;
  const dict = await getDictionary(safeLang);
  const data = (dict.subpages as any)?.['ugc'];

  if (!data) return null;

  return (
    <>
      <ServiceHero 
        variableLines={[
          { text: "AUTENTNE", size: "lg", italic: true },
          { text: "UGC SISU", size: "2xl", weight: "black", color: "red" }
        ]}
        title={data.hero?.title || ""} 
        subtitle={data.hero?.subtitle}
        imageSrc="/assets/images/ugc_creator_1775727233609.png"
      />
      
      <Section variant="dark" className="border-y border-[#DC2626]/30">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
            <div className="flex flex-col gap-8">
               <h3 className="text-[#DC2626] font-bold text-xs tracking-widest uppercase">{data.customSections?.impactLabel || "/ REAALNE MÕJU"}</h3>
               <TextReveal className="text-5xl md:text-7xl font-heading text-white uppercase leading-[0.9] whitespace-pre-line">
                 {data.customSections?.impactTitle || "LOOME VIDEOT,\nMIS PEATAB\nSKROLLIMISE."}
               </TextReveal>
            </div>
            <div className="flex flex-col gap-12 justify-center">
               <p className="text-[#9CA3AF] text-lg uppercase tracking-widest leading-relaxed border-l-2 border-[#1F2937] pl-8">
                 {data.customSections?.impactDesc || "Tänapäeva tarbija ei usalda reklaami, ta usaldab teisi inimesi. Meie UGC võrgustik toob teie brändini sisu, mis tundub omana ja toob konversioone."}
               </p>
            </div>
          </div>
        </Container>
      </Section>

      {data.process && (
        <Section variant="charcoal">
          <Container>
             <div className="mb-20">
               <TextReveal className="text-4xl md:text-6xl font-heading text-white uppercase">{data.customSections?.processTitle || "KUIDAS MEIE UGC TÖÖTAB"}</TextReveal>
             </div>
             <ProcessCards items={data.process} />
          </Container>
        </Section>
      )}

      <Section variant="dark">
        <Container>
           <div className="mb-16">
              <h3 className="font-heading text-3xl text-white uppercase">{data.customSections?.examplesTitle || "VIIMASED NÄITED"}</h3>
           </div>
           <BentoGrid items={[
             { title: "SKINCARE BRAND", subtitle: "2.4M REACH", imageSrc: "/assets/images/ugc_creator_1775727233609.png" },
             { title: "TECH STARTUP", subtitle: "12% CONV", imageSrc: "/assets/images/app_dev_concept_1775727205295.png" },
             { title: "FASHION HOUSE", subtitle: "8x ROAS", imageSrc: "/assets/images/hero_woman_red_1775723881964.png" }
           ]} />
        </Container>
      </Section>
    </>
  );
}
