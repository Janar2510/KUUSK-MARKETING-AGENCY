'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { ScrollReveal } from './scroll-reveal';
import { CircularButton } from './circular-button';

interface HeroAnimatedProps {
  safeLang: string;
  consultationText: string;
}

export function HeroAnimated({ safeLang, consultationText }: HeroAnimatedProps) {
  return (
    <Container className="relative z-10 flex flex-col h-full flex-grow justify-between py-4">
      {/* Top Section: "BE THE BRAND" */}
      <div className="flex flex-col items-start gap-2">
        <motion.div 
           initial={{ opacity: 0, x: -50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
           className="font-heading text-7xl md:text-[120px] lg:text-[180px] leading-[0.8] text-[#FAFAFA] tracking-tighter uppercase"
        >
          BE THE
        </motion.div>
        <motion.div 
           initial={{ opacity: 0, x: 50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
           className="font-heading text-7xl md:text-[120px] lg:text-[180px] leading-[0.8] text-[#FAFAFA] tracking-tighter uppercase ml-16 md:ml-36 transition-all duration-700"
        >
          BRAND
        </motion.div>
      </div>

      {/* Middle Meta Info */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full items-center">
         <div className="md:col-span-3">
            <p className="text-[#FAFAFA]/60 text-[10px] uppercase font-bold tracking-[0.4em] leading-relaxed">
               WE SCALE<br/>VISIONARY COMPANIES
            </p>
         </div>
         <div className="md:col-span-6 flex justify-center">
            <ScrollReveal variant="scale" delay={0.6}>
               <CircularButton href={`/${safeLang}/kontakt`} variant="white-blur" size="md" className="backdrop-blur-none" iconClassName="text-[#0A0A0A]">
                 {consultationText}
               </CircularButton>
            </ScrollReveal>
         </div>
         <div className="md:col-span-3 text-right">
            <p className="text-[#FAFAFA]/60 text-[10px] uppercase font-bold tracking-[0.4em] leading-relaxed">
              FROM POSITIONING TO ADS —<br/>WE CRAFT SYSTEMS THAT GROW<br/>YOUR IMAGE AND YOUR SALES
            </p>
         </div>
      </div>

      {/* Bottom Section: "THEY REMEMBER" */}
      <div className="flex flex-col items-end gap-2 mt-auto">
        <motion.div 
           initial={{ opacity: 0, x: 50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
           className="font-heading text-7xl md:text-[120px] lg:text-[180px] leading-[0.8] text-[#FAFAFA] tracking-tighter uppercase mr-16 md:mr-36"
        >
          THEY
        </motion.div>
        <motion.div 
           initial={{ opacity: 0, x: -50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
           className="font-heading text-7xl md:text-[120px] lg:text-[180px] leading-[0.8] text-[#FAFAFA] tracking-tighter uppercase transition-all duration-700"
        >
          REMEMBER
        </motion.div>
      </div>
    </Container>
  );
}
