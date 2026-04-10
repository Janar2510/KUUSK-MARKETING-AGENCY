'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FaqItemProps {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItemProps[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-4 max-w-4xl mx-auto w-full">
      {items.map((item, i) => (
        <div 
          key={i} 
          className="border-b border-[#1F2937] overflow-hidden"
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full flex items-center justify-between py-8 text-left group"
          >
            <span className="font-heading text-2xl md:text-4xl text-[#FAFAFA] group-hover:text-[#DC2626] transition-colors duration-300 pr-8">
              {item.question}
            </span>
            <motion.div
              animate={{ rotate: openIndex === i ? 180 : 0 }}
              transition={{ duration: 0.3, ease: 'linear' }}
              className="text-[#9CA3AF] group-hover:text-[#DC2626] flex-shrink-0"
            >
              <ChevronDown size={32} strokeWidth={1} />
            </motion.div>
          </button>
          <AnimatePresence initial={false}>
            {openIndex === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="pb-8 text-[#9CA3AF] text-sm md:text-base leading-relaxed pl-4 border-l-2 border-[#1F2937]">
                  {item.answer}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
