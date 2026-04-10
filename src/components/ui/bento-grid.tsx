'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface BentoItemProps {
  title: string;
  subtitle?: string;
  imageSrc?: string;
  className?: string;
}

export function BentoGrid({ items }: { items: BentoItemProps[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[300px] md:auto-rows-[400px] gap-4">
      {items.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: i * 0.1 }}
          className={cn(
            "group relative overflow-hidden bg-[#0A0A0A] border border-[#111111]",
            item.className
          )}
        >
          {item.imageSrc && (
            <img 
              src={item.imageSrc} 
              alt={item.title} 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 ease-out grayscale group-hover:grayscale-0 mix-blend-luminosity group-hover:mix-blend-normal"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />
          
          <div className="absolute bottom-0 left-0 p-8 flex flex-col gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <h3 className="font-heading text-3xl text-white uppercase leading-none">
              {item.title}
            </h3>
            {item.subtitle && (
              <p className="text-[#DC2626] text-xs font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                {item.subtitle}
              </p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
