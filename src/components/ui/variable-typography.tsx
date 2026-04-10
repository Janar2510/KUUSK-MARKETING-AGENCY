'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TypographyLine {
  text: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  weight?: 'normal' | 'bold' | 'black';
  color?: 'white' | 'red' | 'gray';
  italic?: boolean;
}

interface VariableTypographyProps {
  lines: TypographyLine[];
  className?: string;
  delay?: number;
}

export function VariableTypography({ lines, className, delay = 0 }: VariableTypographyProps) {
  return (
    <div className={cn("flex flex-col items-start gap-1 md:gap-2", className)}>
      {lines.map((line, i) => {
        const sizeClass = {
          'sm': 'text-xl md:text-3xl',
          'md': 'text-3xl md:text-5xl',
          'lg': 'text-5xl md:text-7xl',
          'xl': 'text-7xl md:text-9xl',
          '2xl': 'text-[100px] md:text-[180px]',
        }[line.size || 'md'];

        const colorClass = {
          'white': 'text-[#FAFAFA]',
          'red': 'text-[#DC2626]',
          'gray': 'text-[#9CA3AF]',
        }[line.color || 'white'];

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ 
                duration: 0.8, 
                delay: delay + (i * 0.15),
                ease: [0.22, 1, 0.36, 1] 
            }}
            className={cn(
              "font-heading uppercase leading-[0.9] tracking-tighter overflow-hidden",
              sizeClass,
              colorClass,
              line.weight === 'black' ? 'font-black' : line.weight === 'bold' ? 'font-bold' : 'font-normal',
              line.italic && 'italic'
            )}
          >
            {line.text}
          </motion.div>
        );
      })}
    </div>
  );
}
