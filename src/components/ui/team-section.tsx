import React from 'react';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';

export function TeamSection({ dict }: { dict: any }) {
  const custom = dict.subpages?.meist?.customSections || {};

  return (
    <Section variant="dark" className="pt-32 pb-32">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          <div className="lg:col-span-12 flex items-baseline justify-between mb-8 border-b border-[#1F2937] pb-8">
            <h2 className="font-heading text-6xl md:text-[140px] text-[#FAFAFA] leading-none uppercase tracking-tighter">
              {custom.teamTitle || "WHO'S BEHIND"}
            </h2>
            <span className="text-[#9CA3AF] text-sm md:text-base tracking-[0.3em] font-bold uppercase hidden md:block">
              {custom.teamLabel || "/TEAM"}
            </span>
          </div>

          <div className="lg:col-span-5">
            <div className="w-full aspect-[4/5] bg-[#111111] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
               <img src="/assets/images/case_study_1775723909793.png" alt="Team Member 1" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="lg:col-span-2 hidden lg:flex flex-col items-center justify-center">
            {/* Spacer / Design element */}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-12">
            <div className="w-full aspect-[4/5] bg-[#111111] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
               <img src="/assets/images/hero_woman_red_1775723881964.png" alt="Team Member 2" className="w-full h-full object-cover" />
            </div>
            
            <div className="flex flex-col gap-6 w-full max-w-sm ml-auto">
               <p className="text-[#9CA3AF] text-sm uppercase tracking-widest leading-relaxed">
                 {custom.teamDesc1 || "We don't run marketing — we build systems that bring results. No vanity, no chaos, no guessing."}
               </p>
               <p className="text-[#9CA3AF] text-sm uppercase tracking-widest leading-relaxed">
                 {custom.teamDesc2 || "We focus on clarity, outcomes, and structure. Every message, post, or ad you'll see — has real thinking behind it."}
               </p>
               <div className="pt-8">
                 <a href={`/${dict.lang || 'en'}/kontakt`} className="text-[#FAFAFA] text-sm font-bold uppercase tracking-[0.2em] border-b border-[#FAFAFA] pb-1 hover:text-[#DC2626] hover:border-[#DC2626] transition-colors">
                   {custom.teamCta || "LETS DISCUSS YOUR CASE ↗"}
                 </a>
               </div>
            </div>
          </div>
          
        </div>
      </Container>
    </Section>
  );
}
