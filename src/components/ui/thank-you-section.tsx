import React from 'react';
import { Container } from '@/components/layout/container';

export function ThankYouSection({ dict }: { dict: any }) {
  const custom = dict.subpages?.meist?.customSections || {};
  
  const labelsRows = custom.thankYouLabelRows || ["ARE YOU", "INTERESTED IN", "STARTING PROJECT", "WITH ME?"];
  const titleCols = custom.thankYouTitleCols || ["THANK", "YOU", "FOR WATCHING!"];

  return (
    <div className="w-full bg-[#E5E5E5] py-32 flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Background radial gradient simulating depth / vignette */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] mix-blend-multiply opacity-20 pointer-events-none" />

      <Container className="relative z-10">
        <div className="flex flex-col items-center justify-center w-full">
          
          <div className="flex w-full items-center justify-center relative">
            {/* Top Text "THANK" */}
            <h2 className="font-heading text-[18vw] md:text-[min(24vw,300px)] leading-[0.8] text-[#111111] uppercase tracking-[0.02em] text-center scale-y-[1.1]">
              {titleCols[0]}
            </h2>
          </div>

          <div className="flex w-full flex-col md:flex-row items-center justify-center gap-8 md:gap-16 my-4 md:my-0">
            {/* Small Text Blocks Left */}
            <div className="flex flex-col text-[#111111] text-xs md:text-sm font-bold uppercase tracking-widest text-center md:text-right w-full md:w-auto">
              {labelsRows.map((line: string, i: number) => (
                <span key={i} className="leading-tight">{line}</span>
              ))}
            </div>

            {/* Middle Big Text "YOU" */}
            <h2 className="font-heading text-[18vw] md:text-[min(24vw,300px)] leading-[0.8] text-[#111111] uppercase tracking-tighter text-center scale-y-[1.1]">
              {titleCols[1]}
            </h2>

            {/* Small Text Blocks Right */}
            <div className="flex flex-col text-[#111111] text-xs md:text-sm font-bold uppercase tracking-widest text-center md:text-left w-full md:w-auto mt-4 md:mt-0">
              <span className="leading-tight max-w-[200px]">
                {custom.thankYouTextSide || "I'M OPEN TO NEW PROJECTS AND READY TO WORK WITH YOU!"}
              </span>
            </div>
          </div>

          <div className="flex w-full items-center justify-center">
             {/* Bottom Text "FOR WATCHING!" */}
            <h2 className="font-heading text-[15vw] md:text-[min(20vw,240px)] leading-[0.8] text-[#111111] uppercase tracking-tighter text-center">
              {titleCols[2]}
            </h2>
          </div>

        </div>
        
        {/* Footer style small texts at the bottom edge */}
        <div className="hidden md:flex items-center justify-between w-full mt-32 text-[#888888] text-[9px] uppercase tracking-[0.3em] font-bold">
           <span>WEB DESIGN</span>
           <span>+</span>
           <span>LANDING PAGE</span>
           <span>+</span>
           <span>MARKETING</span>
           <span>+</span>
           <span>AGENCY</span>
           <span>+</span>
           <span>DESIGN</span>
        </div>

      </Container>
    </div>
  );
}
