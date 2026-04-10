import React from 'react';
import { getDictionary } from '@/i18n/getDictionary';
import { type Locale, i18n } from '@/i18n/config';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { ServiceHero } from '@/components/ui/service-hero';
import { BentoGrid } from '@/components/ui/bento-grid';
import { DiagonalDivider } from '@/components/ui/diagonal-divider';
import { TextReveal } from '@/components/ui/text-reveal';

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const safeLang = i18n.locales.includes(lang as Locale) ? (lang as Locale) : i18n.defaultLocale;
  const dict = await getDictionary(safeLang);
  const data = (dict.subpages as any)?.['fotograafia'];

  if (!data) return null;

  return (
    <>
      <ServiceHero 
        variableLines={[
          { text: "VISUAALNE", size: "xl", weight: "black" },
          { text: "AUTORITEET", size: "2xl", color: "red", italic: true }
        ]}
        title={data.hero?.title || ""} 
        subtitle={data.hero?.subtitle}
        imageSrc="/assets/images/photography_studio_1775727218687.png"
      />
      
      <DiagonalDivider direction="up" color="#FAFAFA" />

      <Section variant="light" className="py-32">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-8">
              <h2 className="font-heading text-5xl md:text-7xl text-[#0A0A0A] uppercase leading-none whitespace-pre-line">
                {data.customSections?.mainSlogan || "PUHAS.\nTERAV.\nKINEMAATILINE."}
              </h2>
              <p className="text-[#111111] text-lg font-medium max-w-md uppercase tracking-widest leading-relaxed">
                {data.customSections?.desc || "Me ei pildista lihtsalt objekte. Me püüame kinni emotsiooni ja brändi olemuse, mis müüb ilma sõnadeta."}
              </p>
            </div>
            <div className="relative aspect-square bg-[#0A0A0A]">
               <img 
                 src="/assets/images/red_tinted_man_1775723896015.png" 
                 alt="Portrait" 
                 className="w-full h-full object-cover grayscale opacity-80"
               />
            </div>
          </div>
        </Container>
      </Section>

      {data.gallery && (
        <Section variant="dark" className="pt-24 pb-40">
          <Container>
             <div className="mb-20 text-center">
               <TextReveal className="text-4xl md:text-6xl font-heading text-white uppercase">{data.customSections?.galleryHeading || "MEIE GALERII"}</TextReveal>
             </div>
             <BentoGrid items={data.gallery.map((g: any, i: number) => ({ 
               title: g.title, 
               subtitle: g.subtitle, 
               imageSrc: i === 0 ? "/assets/images/photography_studio_1775727218687.png" : i === 1 ? "/assets/images/hero_woman_red_1775723881964.png" : "/assets/images/case_study_1775723909793.png",
               className: i === 2 ? "md:col-span-2" : ""
             }))} />
          </Container>
        </Section>
      )}
    </>
  );
}
