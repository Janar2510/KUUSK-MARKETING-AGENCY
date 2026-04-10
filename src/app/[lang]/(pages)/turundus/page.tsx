import React from 'react';
import { getDictionary } from '@/i18n/getDictionary';
import { type Locale, i18n } from '@/i18n/config';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { ServiceHero } from '@/components/ui/service-hero';
import { ProcessCards } from '@/components/ui/process-cards';
import { MarqueeText } from '@/components/ui/marquee-text';
import { TextReveal } from '@/components/ui/text-reveal';
import { Text3D } from '@/components/ui/text-3d';

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const safeLang = i18n.locales.includes(lang as Locale) ? (lang as Locale) : i18n.defaultLocale;
  const dict = await getDictionary(safeLang);
  const data = (dict.subpages as any)?.['turundus'];

  if (!data) return null;

  return (
    <>
      <ServiceHero 
        variant="centered"
        variableLines={[
          { text: "TURUNDUS", size: "2xl", weight: "black" },
          { text: "MIS TOOB TULEMUSI", size: "md", color: "gray" }
        ]}
        title={data.hero?.title || ""} 
        subtitle={data.hero?.subtitle}
        imageSrc="/assets/images/red_tinted_man_1775723896015.png"
      />
      
      <section className="py-12 bg-[#DC2626] text-white">
        <MarqueeText speed="20s">
          <span className="mx-8">PAID ADS</span>
          <span className="mx-8 font-black">ROAS FOCUS</span>
          <span className="mx-8">STRATEGY</span>
          <span className="mx-8 font-black">SCALING</span>
        </MarqueeText>
      </section>

      <Section variant="dark" className="pt-32">
        <Container>
          <div className="flex flex-col gap-12 mb-32">
            <Text3D text={"DATA\nDRIVEN\nSTRATEGY"} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="flex flex-col gap-6">
               <TextReveal className="text-3xl md:text-5xl font-heading text-white uppercase leading-tight">
                 {data.customSections?.agencyLabel || "ME EI OLE LIHTSALT AGENTUUR. ME OLEME TEIE KASVUPARTNER."}
               </TextReveal>
            </div>
            <div className="flex flex-col gap-8 text-[#9CA3AF] text-lg uppercase tracking-widest">
               <p>{data.customSections?.agencyDesc1 || "Kasutame andmeid ja psühholoogiat, et luua kampaaniaid, mis ei tekita lihtsalt tähelepanu, vaid toovad kvalifitseeritud müügivihjeid."}</p>
               <p className="text-[#DC2626] font-bold">{data.customSections?.agencyDesc2 || "Iga sent peab töötama."}</p>
            </div>
          </div>
        </Container>
      </Section>

      {data.features && (
        <Section variant="charcoal">
          <Container>
            <ProcessCards items={data.features.map((f: any, i: number) => ({ number: `/0${i+1}`, title: f.title, description: f.subtitle }))} />
          </Container>
        </Section>
      )}

      <Section variant="dark">
        <Container className="text-center py-20">
           <div className="inline-block px-12 py-12 border-2 border-[#DC2626] relative group overflow-hidden">
              <div className="absolute inset-0 bg-[#DC2626] transform translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <a href={`/${safeLang}/kontakt`} className="relative z-10 font-heading text-4xl md:text-6xl text-white uppercase">
                {data.customSections?.cta || "ALUSTA KASVU ↗"}
              </a>
           </div>
        </Container>
      </Section>
    </>
  );
}
