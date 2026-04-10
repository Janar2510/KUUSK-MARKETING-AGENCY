import React from 'react';
import { getDictionary } from '@/i18n/getDictionary';
import { type Locale, i18n } from '@/i18n/config';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { ServiceHero } from '@/components/ui/service-hero';
import { ProcessCards } from '@/components/ui/process-cards';
import { DiagonalDivider } from '@/components/ui/diagonal-divider';
import { TextReveal } from '@/components/ui/text-reveal';

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const safeLang = i18n.locales.includes(lang as Locale) ? (lang as Locale) : i18n.defaultLocale;
  const dict = await getDictionary(safeLang);
  const data = (dict.subpages as any)?.['arendus'];

  if (!data) return null;

  return (
    <>
      <ServiceHero 
        variableLines={[
          { text: "TEHNILINE", size: "lg", color: "gray" },
          { text: "EESTVEDAMINE", size: "xl", weight: "black" }
        ]}
        title={data.hero?.title || ""} 
        subtitle={data.hero?.subtitle}
        imageSrc="/assets/images/app_dev_concept_1775727205295.png"
      />
      
      <DiagonalDivider direction="down" color="#DC2626" />

      <Section variant="charcoal" className="pt-40">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
            <div className="md:col-span-12">
               <TextReveal className="text-6xl md:text-[120px] font-heading text-white leading-[0.8] mb-12 whitespace-pre-line">
                 {data.customSections?.mainSlogan || "MODERNE STACK.\nPIIRITU VÕIMEKUS."}
               </TextReveal>
            </div>
            <div className="md:col-span-6">
              <p className="text-[#9CA3AF] text-lg uppercase tracking-[0.2em] leading-relaxed">
                {data.customSections?.desc || "Me ei ehita lihtsalt koode. Me ehitame süsteeme, mis töötavad teie äri heaks 24/7. Skaleeritavus, turvalisus ja kiirus on meie arenduse alustalad."}
              </p>
            </div>
          </div>
          
          {data.features && (
            <div className="mt-20">
              <ProcessCards items={data.features.map((f: any, i: number) => ({ number: `[0${i+1}]`, title: f.title, description: f.subtitle }))} />
            </div>
          )}
        </Container>
      </Section>

      <Section variant="dark">
        <Container>
           <div className="border border-[#DC2626] p-12 md:p-24 flex flex-col items-center text-center gap-8">
              <h3 className="font-heading text-4xl md:text-7xl text-white uppercase italic">{data.customSections?.nextGenTitle || "NEXT-GEN PERFORMANCE"}</h3>
              <p className="text-[#9CA3AF] text-sm uppercase tracking-widest max-w-xl">
                 {data.customSections?.nextGenDesc || "Kasutame maailma tipptehnoloogiaid (Next.js, React, Node), et tagada teie rakenduse edu nii täna kui ka kümne aasta pärast."}
              </p>
              <div className="pt-8">
                 <a href={`/${safeLang}/kontakt`} className="inline-flex items-center gap-4 bg-[#DC2626] text-white px-10 py-5 font-heading text-xl uppercase hover:bg-white hover:text-black transition-all">
                   {data.customSections?.cta || "KONSULTATSIOON ↗"}
                 </a>
              </div>
           </div>
        </Container>
      </Section>
    </>
  );
}
