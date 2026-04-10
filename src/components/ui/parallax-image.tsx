'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export function ParallaxImage({
  src,
  alt,
  className,
  priority = false,
  overlay = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  overlay?: boolean | string;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden w-full h-full", className)}>
      <motion.div style={{ y, scale }} className="absolute inset-0 w-full h-full">
        {/* We use a standard img tag with object-cover here to avoid Next.js Image component complexity if sizes aren't explicitly passed, 
            but for production, using next/image with layout="fill" is better */}
        <picture>
           <img
             src={src}
             alt={alt}
             loading={priority ? "eager" : "lazy"}
             className="w-full h-full object-cover"
           />
        </picture>
      </motion.div>
      {overlay && (
        <div 
          className="absolute inset-0 mix-blend-multiply opacity-50"
          style={{ backgroundColor: typeof overlay === 'string' ? overlay : '#DC2626' }}
        />
      )}
    </div>
  );
}
