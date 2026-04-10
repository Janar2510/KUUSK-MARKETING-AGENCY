'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export function FaqSection({ dict }: { dict: any }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqData = dict.subpages?.kkk?.items || [];
  const custom = dict.subpages?.meist?.customSections || {};

  return (
    <div className="bg-[#0A0A0A] w-full py-32 border-b border-[#1F2937]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start">
          
          <div className="lg:col-span-4 flex flex-col gap-6 sticky top-32">
            <span className="text-[#9CA3AF] text-sm uppercase tracking-[0.2em]">{custom.faqLabel || "/FAQ"}</span>
            <h2 className="font-heading text-6xl md:text-8xl text-white uppercase leading-[0.85] whitespace-pre-line">
              {custom.faqTitle || "QUESTIONS\nYOU MIGHT\nASK"}
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col">
            <div className="border-t border-[#1F2937]">
              {faqData.map((faq: any, index: number) => {
                const isActive = activeIndex === index;

                return (
                  <div key={index} className="border-b border-[#1F2937]">
                    <button
                      onClick={() => setActiveIndex(isActive ? null : index)}
                      className="w-full flex items-start text-left py-8 md:py-10 group"
                    >
                      <div className="flex-none w-16 md:w-24">
                        <span className="text-[#9CA3AF] text-xl md:text-3xl font-light">
                          /0{index + 1}
                        </span>
                      </div>
                      
                      <div className="flex-1 pr-8">
                        <h3 className={`font-heading text-3xl md:text-5xl uppercase transition-colors duration-300 ${isActive ? 'text-[#DC2626]' : 'text-[#FAFAFA] group-hover:text-[#FAFAFA]/70'}`}>
                          {faq.question}
                        </h3>
                        
                        <AnimatePresence>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0, marginTop: 0 }}
                              animate={{ height: "auto", opacity: 1, marginTop: "1.5rem" }}
                              exit={{ height: 0, opacity: 0, marginTop: 0 }}
                              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="text-[#9CA3AF] text-sm md:text-base leading-relaxed uppercase tracking-widest max-w-2xl">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="flex-none pt-2">
                        {isActive ? (
                          <ArrowDownRight className="text-[#DC2626] transition-transform" size={28} strokeWidth={1} />
                        ) : (
                          <ArrowUpRight className="text-[#FAFAFA] opacity-50 group-hover:opacity-100 transition-transform" size={28} strokeWidth={1} />
                        )}
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}
