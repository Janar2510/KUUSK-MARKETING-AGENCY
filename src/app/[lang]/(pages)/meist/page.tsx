import React from 'react';
import { getDictionary } from '@/i18n/getDictionary';
import { type Locale, i18n } from '@/i18n/config';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { ServiceHero } from '@/components/ui/service-hero';
import { TextReveal } from '@/components/ui/text-reveal';
import { VariableTypography } from '@/components/ui/variable-typography';
import { DiagonalDivider } from '@/components/ui/diagonal-divider';

import { FaqSection } from '@/components/ui/faq-section';
import { TeamSection } from '@/components/ui/team-section';
import { ThankYouSection } from '@/components/ui/thank-you-section';

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const safeLang = i18n.locales.includes(lang as Locale) ? (lang as Locale) : i18n.defaultLocale;
  const dict = await getDictionary(safeLang);
  const data = (dict.subpages as any)?.['meist'];
  const custom = data?.customSections || {};

  if (!data) return null;

  return (
    <>
      <ServiceHero 
        variableLines={[
          { text: custom.heroVariable1 || "BRÄNDI", size: "lg", color: "gray" },
          { text: custom.heroVariable2 || "ARHITEKTID", size: "2xl", weight: "black" }
        ]}
        title={data.hero?.title || ""} 
        subtitle={data.hero?.subtitle}
        imageSrc="/assets/images/hero_woman_red_1775723881964.png"
      />
      
      <DiagonalDivider direction="down" color="#0A0A0A" />

      {/* Team Section */}
      <TeamSection dict={{ ...dict, lang: safeLang }} />

      <Section variant="light" className="pt-40 pb-32">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
             <div className="md:col-span-12 mb-12">
                <TextReveal className="text-6xl md:text-[min(10vw,140px)] font-heading text-[#0A0A0A] leading-[0.8] uppercase tracking-tighter whitespace-pre-line">
                   {custom.mainSlogan || "LOOME SÜSTEEME.\nMITTE LIHTSALT\nREKLAAME."}
                </TextReveal>
             </div>
             
             <div className="md:col-span-6 flex flex-col gap-8">
                <p className="text-[#111111] text-xl font-medium uppercase tracking-widest leading-relaxed">
                   {custom.bodyPara || "6K sündis soovist pakkuda enamat kui lihtsalt pindmist turundust. Meie lähenemine on strateegiline, andmepõhine ja kineetiline."}
                </p>
                <div className="w-full aspect-video bg-[#0A0A0A] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                   <img src="/assets/images/case_study_1775723909793.png" alt="Office" className="w-full h-full object-cover" />
                </div>
             </div>
             
             <div className="md:col-span-6 flex flex-col gap-12 pt-12 md:pt-48">
                <div className="flex flex-col gap-4">
                  <span className="text-[#DC2626] font-bold tracking-widest uppercase">
                    {custom.philosophyLabel || "/ MEIE FILOSOOFIA"}
                  </span>
                  <p className="text-[#9CA3AF] text-lg leading-relaxed uppercase">
                    {custom.philosophyText || "Me usume, et iga bränd on kineetiline energia. Kui see kord liikuma lükata õige strateegiaga, on selle mõju peatamatu."}
                  </p>
                </div>
                
                <VariableTypography 
                  lines={[
                    { text: custom.philosophyVars?.q || "Kvaliteet", size: "md", weight: "bold" },
                    { text: custom.philosophyVars?.s || "Kiirus", size: "lg", color: "red", italic: true },
                    { text: custom.philosophyVars?.r || "Reaalsed tulemused", size: "md" }
                  ]}
                />
             </div>
          </div>
        </Container>
      </Section>

      <Section variant="charcoal">
        <Container className="py-32">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              <div className="flex flex-col gap-4 border-t border-[#1F2937] pt-8">
                 <h4 className="font-heading text-4xl text-white">{custom.strategyTitle || "STRATEEGIA"}</h4>
                 <p className="text-[#9CA3AF] text-sm uppercase tracking-widest">
                    {custom.strategyDesc || "Põhjalik analüüs enne esimestki rida koodi või disaini."}
                 </p>
              </div>
              <div className="flex flex-col gap-4 border-t border-[#1F2937] pt-8">
                 <h4 className="font-heading text-4xl text-white text-[#DC2626]">{custom.executionTitle || "TEOSTUS"}</h4>
                 <p className="text-[#9CA3AF] text-sm uppercase tracking-widest">
                    {custom.executionDesc || "Maailmatasemel visuaalid ja tehnilised lahendused."}
                 </p>
              </div>
              <div className="flex flex-col gap-4 border-t border-[#1F2937] pt-8">
                 <h4 className="font-heading text-4xl text-white">{custom.analysisTitle || "ANALÜÜS"}</h4>
                 <p className="text-[#9CA3AF] text-sm uppercase tracking-widest">
                    {custom.analysisDesc || "Pidev optimeerimine maksimaalse ROI saavutamiseks."}
                 </p>
              </div>
           </div>
        </Container>
      </Section>

      {/* FAQ Section */}
      <FaqSection dict={{ ...dict, lang: safeLang }} />
      <ThankYouSection dict={{ ...dict, lang: safeLang }} />

    </>
  );
}
