import React from 'react';
import { getDictionary } from '@/i18n/getDictionary';
import { type Locale, i18n } from '@/i18n/config';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { ServiceHero } from '@/components/ui/service-hero';
import { ProcessCards } from '@/components/ui/process-cards';
import { BentoGrid } from '@/components/ui/bento-grid';
import { DiagonalDivider } from '@/components/ui/diagonal-divider';
import { TextReveal } from '@/components/ui/text-reveal';
import { ScrollReveal, ScrollRevealItem } from '@/components/ui/scroll-reveal';

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const safeLang = i18n.locales.includes(lang as Locale) ? (lang as Locale) : i18n.defaultLocale;
  const dict = await getDictionary(safeLang);
  const data = (dict.subpages as any)?.['veebidisain'];

  if (!data) return null;

  return (
    <>
      <ServiceHero 
        variant="3d"
        title={data.hero?.title || "VEEBIDISAIN"} 
        subtitle={data.hero?.subtitle}
        imageSrc="/assets/images/webdesign_hero_bg.png"
      />
      
      <DiagonalDivider direction="down" color="#111111" />

      {/* ── Audience ─────────────────────────────────── */}
      {dict.home?.audience && (
        <Section variant="charcoal" className="pt-24 pb-12">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-8 lg:gap-16">
              <div className="md:col-span-1 lg:col-span-5">
                <ScrollReveal variant="fade-up">
                  <div className="w-full aspect-square md:aspect-[4/5] bg-[#0A0A0A] overflow-hidden flex items-center justify-center relative">
                    <div className="w-full h-full bg-[#991B1B]/40 mix-blend-multiply opacity-50 absolute inset-0 z-10" />
                    <img src="/assets/images/audience_group_red.png" alt="Audience" className="w-full h-full object-cover" />
                  </div>
                </ScrollReveal>
              </div>
              
              <div className="md:col-span-1 lg:col-span-7 flex flex-col justify-center mt-8 md:mt-0">
                <ScrollReveal variant="fade-in">
                  <h3 className="text-[#FAFAFA]/50 text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold mb-8 md:mb-12">
                    / {dict.home.audience.title}
                  </h3>
                </ScrollReveal>

                <ScrollReveal stagger className="flex flex-col gap-8 md:gap-10 lg:gap-12">
                  {dict.home.audience.items?.map((item: any, idx: number) => (
                    <ScrollRevealItem key={idx} className="flex flex-col gap-2 group">
                      <h2 className={`font-heading text-[12vw] sm:text-6xl md:text-5xl lg:text-7xl leading-none md:leading-tight uppercase transition-colors duration-300 ${idx === 2 ? 'text-[#DC2626]' : 'text-[#FAFAFA] group-hover:text-[#FAFAFA]/70'}`}>
                        {item.name}
                      </h2>
                      <p className="text-[#9CA3AF] text-xs sm:text-sm md:text-xs lg:text-base max-w-sm ml-auto border-t border-[#1F2937] pt-2 md:pt-4 uppercase tracking-widest text-right">
                        {item.desc}
                      </p>
                    </ScrollRevealItem>
                  ))}
                </ScrollReveal>
              </div>
            </div>
          </Container>
        </Section>
      )}

      {data.process && (
        <Section variant="charcoal" className="pt-20">
          <Container>
            <div className="mb-20 max-w-2xl">
              <TextReveal className="text-4xl md:text-6xl font-heading text-[#FAFAFA] uppercase leading-tight">
                {data.customSections?.processTitle || "MEIE PROTSESS ON LOODUD TULEMUSTEKS"}
              </TextReveal>
            </div>
            <ProcessCards items={data.process} />
          </Container>
        </Section>
      )}

      {data.gallery && (
        <Section variant="dark">
          <Container>
             <div className="mb-16">
               <h3 className="text-[#DC2626] text-sm font-bold tracking-[0.3em] uppercase mb-4">
                 {data.customSections?.galleryTitle || "/ VALITUD TÖÖD"}
               </h3>
             </div>
             <BentoGrid items={data.gallery.map((g: any, i: number) => ({ 
               title: g.title, 
               subtitle: g.subtitle, 
               imageSrc: i === 0 ? "/assets/images/case_study_1775723909793.png" : i === 1 ? "/assets/images/web_design_abstract_1775727192066.png" : "/assets/images/hero_woman_red_1775723881964.png",
               className: i === 0 ? "md:col-span-2 md:row-span-2" : ""
             }))} />
          </Container>
        </Section>
      )}

      <Section variant="charcoal">
        <Container className="text-center py-20">
           <TextReveal className="text-5xl md:text-8xl font-heading text-[#FAFAFA] uppercase mb-12">
             {data.customSections?.ctaSlogan || "VALMIS OMA KUVANDIT MUUTMA?"}
           </TextReveal>
           <div className="flex justify-center">
             <a href={`/${safeLang}/kontakt`} className="font-heading text-2xl text-[#DC2626] hover:text-white transition-colors border-b-2 border-[#DC2626] pb-2">
               {data.customSections?.ctaLink || "ALUSTA SIIT ↗"}
             </a>
           </div>
        </Container>
      </Section>
    </>
  );
}
