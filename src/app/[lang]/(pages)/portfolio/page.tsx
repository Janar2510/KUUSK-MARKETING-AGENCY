import React from 'react';
import { getDictionary } from '@/i18n/getDictionary';
import { type Locale, i18n } from '@/i18n/config';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { ServiceHero } from '@/components/ui/service-hero';
import { BentoGrid } from '@/components/ui/bento-grid';
import { TextReveal } from '@/components/ui/text-reveal';

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const safeLang = i18n.locales.includes(lang as Locale) ? (lang as Locale) : i18n.defaultLocale;
  const dict = await getDictionary(safeLang);
  const data = (dict.subpages as any)?.['portfolio'];

  if (!data) return null;

  return (
    <>
      <ServiceHero 
        variableLines={[
          { text: data.customSections?.heroVariable1 || "MEIE", size: "lg", color: "gray" },
          { text: data.customSections?.heroVariable2 || "PORTFOOLIO", size: "2xl", weight: "black" }
        ]}
        title={data.hero?.title || "PORTFOLIO"} 
        subtitle={data.hero?.subtitle}
        imageSrc="/images/portfolio/IMG_8232.JPG"
      />
      
      <Section variant="dark" className="border-t border-[#1F2937]">
        <Container>
           <div className="mb-24">
              <TextReveal className="text-5xl md:text-8xl font-heading text-white uppercase italic tracking-tighter whitespace-pre-line">
                {data.customSections?.mainSlogan || "TULEMUSED, MIS\nKÕNELEVAD ISEENDA EEST."}
              </TextReveal>
           </div>
           
           <BentoGrid items={[
             { title: "ECHO BRANDING", subtitle: "BRAND IDENTITY", imageSrc: "/assets/images/hero_woman_red_1775723881964.png", className: "md:col-span-2 md:row-span-2" },
             { title: "TECH FLOW", subtitle: "WEB DEVELOPMENT", imageSrc: "/assets/images/app_dev_concept_1775727205295.png" },
             { title: "LUMINA STUDIO", subtitle: "PHOTOGRAPHY", imageSrc: "/assets/images/photography_studio_1775727218687.png" },
             { title: "URBAN UGC", subtitle: "CONTENT CREATION", imageSrc: "/assets/images/ugc_creator_1775727233609.png", className: "md:col-span-2" },
             { title: "VIBE EVENTS", subtitle: "EVENT PRODUCTION", imageSrc: "/assets/images/events_production_1775727251946.png" },
             { title: "MARKET PRO", subtitle: "DIGITAL MARKETING", imageSrc: "/assets/images/web_design_abstract_1775727192066.png" }
           ]} />
        </Container>
      </Section>

      <Section variant="charcoal">
        <Container className="text-center py-20">
           <h3 className="font-heading text-4xl text-white uppercase mb-8">{data.customSections?.ctaSlogan || "SOOVID SARNAST TULEMUST?"}</h3>
           <div className="flex justify-center flex-col md:flex-row gap-8 items-center">
              <a href={`/${safeLang}/kontakt`} className="bg-[#DC2626] text-white px-12 py-6 font-heading text-xl uppercase hover:bg-white hover:text-black transition-all">
                {data.customSections?.ctaLink || "VÕTA ÜHENDUST ↗"}
              </a>
           </div>
        </Container>
      </Section>
    </>
  );
}
