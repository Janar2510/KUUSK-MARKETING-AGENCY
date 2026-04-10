'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ProcessCardProps {
  number: string;
  title: string;
  description: string;
}

export function ProcessCards({ items }: { items: ProcessCardProps[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: i * 0.1 }}
          className="group relative bg-[#111111] border border-[#1F2937] p-8 md:p-12 hover:border-[#DC2626] transition-colors duration-500 overflow-hidden"
        >
          {/* Hover red glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#DC2626]/0 via-[#DC2626]/0 to-[#DC2626]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          
          <div className="flex flex-col gap-8 relative z-10">
            <span className="font-heading text-6xl text-[#1F2937] group-hover:text-[#FAFAFA] transition-colors duration-500">
              {item.number}
            </span>
            <div>
              <h3 className="font-heading text-3xl md:text-4xl text-[#FAFAFA] mb-4 uppercase">
                {item.title}
              </h3>
              <p className="text-[#9CA3AF] text-sm md:text-base leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
