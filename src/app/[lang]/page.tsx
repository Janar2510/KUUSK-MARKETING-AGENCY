import React from 'react';
import { getDictionary } from '@/i18n/getDictionary';
import { type Locale, i18n } from '@/i18n/config';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { SectionHeading } from '@/components/layout/section-heading';
import { ScrollReveal, ScrollRevealItem } from '@/components/ui/scroll-reveal';
import { Button } from '@/components/ui/button';
import { CounterStat } from '@/components/ui/counter-stat';
import { MarqueeText } from '@/components/ui/marquee-text';
import { CircularButton } from '@/components/ui/circular-button';
import { Text3D } from '@/components/ui/text-3d';
import { TextReveal } from '@/components/ui/text-reveal';
import { HeroAnimated } from '@/components/ui/hero-animated';

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const safeLang = i18n.locales.includes(lang as Locale) ? (lang as Locale) : i18n.defaultLocale;
  const dict = await getDictionary(safeLang);

  return (
    <>
      {/* ── Hero ─────────────────────────────────── */}
      <section className="relative h-screen flex flex-col pt-32 pb-12 overflow-hidden">
        {/* Cinematic Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/images/echo_hero.png" 
            alt="" 
            className="w-full h-full object-cover object-center"
          />
        </div>

        <HeroAnimated 
          safeLang={safeLang} 
          consultationText={dict.cta?.contactUs || "CONSULTATION ↗"} 
        />
      </section>

      {/* ── Audience ─────────────────────────────────── */}
      <Section variant="charcoal">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-8 lg:gap-16">
            <div className="md:col-span-1 lg:col-span-5">
              {/* Optional Placeholder for Red-Tinted Subject Photo */}
              <ScrollReveal variant="fade-up">
                <div className="w-full aspect-square md:aspect-[4/5] bg-[#0A0A0A] overflow-hidden flex items-center justify-center">
                  <div className="w-full h-full bg-[#991B1B]/40 mix-blend-multiply opacity-50 absolute inset-0 z-10" />
                  <img src="/assets/images/audience_group_red.png" alt="Audience" className="w-full h-full object-cover" />
                </div>
              </ScrollReveal>
            </div>
            
            <div className="md:col-span-1 lg:col-span-7 flex flex-col justify-center mt-8 md:mt-0">
              <ScrollReveal variant="fade-in">
                <h3 className="text-[#FAFAFA]/50 text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold mb-8 md:mb-12">
                  / {dict.home?.audience?.title}
                </h3>
              </ScrollReveal>

              <ScrollReveal stagger className="flex flex-col gap-8 md:gap-10 lg:gap-12">
                {dict.home?.audience?.items?.map((item: any, idx: number) => (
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

      {/* ── Problems & Solutions ─────────────────────────────────── */}
      <Section variant="dark" className="relative">
        <Container>
          <ScrollReveal variant="fade-up" className="mb-24 text-center">
             <h3 className="text-[#FAFAFA]/50 text-[10px] uppercase tracking-[0.3em] font-bold mb-4">
                  / {dict.home?.problems?.title}
             </h3>
             <div className="-ml-6 md:-ml-12 lg:-ml-24 max-w-[120vw] relative z-10">
               <Text3D text={"WE SOLVE REAL MARKETING PROBLEMS"} />
             </div>
          </ScrollReveal>

          <ScrollReveal stagger className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-16 mt-20 relative z-20">
            {dict.home?.problems?.items?.map((item: any, idx: number) => (
              <React.Fragment key={idx}>
                <ScrollRevealItem variant="fade-up" className="flex flex-col gap-4">
                  <span className="text-[#DC2626] font-bold text-[10px] tracking-[0.2em] uppercase">
                    /0{idx + 1} problem
                  </span>
                  <p className="text-[#9CA3AF] text-lg font-medium leading-relaxed">
                    {item.problem}
                  </p>
                </ScrollRevealItem>
                <ScrollRevealItem variant="fade-up" className="flex flex-col gap-4">
                  <span className="text-[#DC2626] font-bold text-[10px] tracking-[0.2em] uppercase">
                    /0{idx + 1} solution
                  </span>
                  <p className="text-[#FAFAFA] text-lg font-medium leading-relaxed">
                    {item.solution}
                  </p>
                </ScrollRevealItem>
              </React.Fragment>
            ))}
          </ScrollReveal>
        </Container>
      </Section>

      {/* ── Capabilities Marquee ──────────────────── */}
      <section className="py-12 bg-[#DC2626] overflow-hidden text-white border-y border-[#991B1B]">
        <MarqueeText speed="25s" className="text-4xl md:text-5xl font-heading font-normal">
          <span className="mx-6">VEEBIDISAIN</span> <span className="mx-6 opacity-50">•</span>
          <span className="mx-6">RAKENDUSTE ARENDUS</span> <span className="mx-6 opacity-50">•</span>
          <span className="mx-6">UGC SISU</span> <span className="mx-6 opacity-50">•</span>
          <span className="mx-6">FOTOGRAAFIA</span> <span className="mx-6 opacity-50">•</span>
          <span className="mx-6">TURUNDUS</span> <span className="mx-6 opacity-50">•</span>
          <span className="mx-6">SÜNDMUSED</span> <span className="mx-6 opacity-50">•</span>
        </MarqueeText>
      </section>

      {/* ── Case Studies & Stats ─────────────────────────────────── */}
      <Section variant="light">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-8 flex flex-col gap-16">
              <ScrollReveal variant="fade-up">
                <SectionHeading 
                  dark={false}
                  title={dict.home?.cases?.title}
                  className="max-w-3xl"
                />
              </ScrollReveal>
              <ScrollReveal variant="fade-up" className="aspect-[4/3] bg-[#E5E5E5] overflow-hidden relative">
                <img src="/assets/images/case_study_1775723909793.png" alt="Case Study" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </ScrollReveal>
            </div>
            
            <div className="lg:col-span-4 flex flex-col">
               <ScrollReveal stagger className="flex flex-col mt-20 lg:mt-64">
                 <h4 className="text-[10px] font-bold text-[#111111] uppercase tracking-[0.2em] mb-4">
                   RESULTS:
                 </h4>
                 <div className="flex flex-col">
                   {dict.home?.cases?.stats?.map((stat: any, i: number) => (
                     <ScrollRevealItem key={i}>
                       <CounterStat value={stat.number} label={stat.label} />
                     </ScrollRevealItem>
                   ))}
                 </div>
               </ScrollReveal>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
