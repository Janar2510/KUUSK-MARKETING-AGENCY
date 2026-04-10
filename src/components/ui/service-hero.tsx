'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { VariableTypography } from './variable-typography';
import { cn } from '@/lib/utils';

interface ServiceHeroProps {
  title: string;
  subtitle?: string;
  imageSrc?: string;
  dark?: boolean;
  variant?: 'split' | 'centered' | '3d';
  variableLines?: Array<{ text: string, size?: any, color?: any, italic?: boolean, weight?: any }>;
}

export function ServiceHero({ 
  title, 
  subtitle, 
  imageSrc, 
  dark = true, 
  variant = 'split',
  variableLines
}: ServiceHeroProps) {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);

  // Design tokens for staggered animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 100, rotateX: 45 },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      transition: {
        duration: 1.2,
        ease: [0.215, 0.61, 0.355, 1.0]
      }
    }
  };

  // Split title if it contains newlines or just use as single line
  const lines = title.split('\n');

  return (
    <section className={cn(
        "relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden",
        dark ? 'bg-[#0A0A0A]' : 'bg-[#FAFAFA]'
    )}>
      {imageSrc && (
        <motion.div style={{ y: y1 }} className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <img 
            src={imageSrc} 
            alt="" 
            className="w-full h-full object-cover object-center" 
          />
        </motion.div>
      )}

      <Container className="relative z-10 w-full">
        {variableLines ? (
          <div className="flex flex-col gap-12">
            <VariableTypography lines={variableLines} />
            {subtitle && (
               <p className="text-[#9CA3AF] text-sm md:text-base font-medium uppercase tracking-widest max-w-2xl leading-relaxed">
                 {subtitle}
               </p>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-start gap-12 w-full">
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col space-y-2 md:space-y-4 w-full"
            >
              {lines.map((text, index) => (
                <motion.h1
                  key={index}
                  variants={itemVariants}
                  className={cn(
                    "font-heading text-7xl md:text-9xl lg:text-[140px] leading-[0.8] uppercase tracking-tighter block",
                    index % 2 === 1 ? 'self-end text-right' : 'self-start',
                    dark ? 'text-[#FAFAFA]' : 'text-[#0A0A0A]'
                  )}
                >
                  {text}
                </motion.h1>
              ))}
            </motion.div>

            {subtitle && (
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1.0 }}
                className="text-[#DC2626] text-sm md:text-base font-bold uppercase tracking-widest border-l-2 border-[#DC2626] pl-6 max-w-xl leading-relaxed"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
