'use client';

import React, { useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';

interface CircularButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'white-blur' | 'red-solid';
  className?: string;
  iconClassName?: string;
  size?: 'md' | 'lg';
}

export function CircularButton({ 
  href, 
  children, 
  variant = 'white-blur',
  className,
  iconClassName,
  size = 'md'
}: CircularButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);

  // Magnetic effect logic
  const x = useSpring(0, { stiffness: 150, damping: 15, mass: 0.1 });
  const y = useSpring(0, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Calculate distance from center
    const xPos = (mouseX - width / 2) * 0.4;
    const yPos = (mouseY - height / 2) * 0.4;
    
    x.set(xPos);
    y.set(yPos);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ x, y }}
      className="inline-block z-50 relative"
    >
      <Link
        href={href}
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        className={cn(
          "flex flex-col items-center justify-center rounded-full transition-transform duration-300 ease-out group overflow-hidden relative",
          {
            "w-32 h-32 md:w-40 md:h-40": size === 'md',
            "w-40 h-40 md:w-56 md:h-56": size === 'lg',
            
            // White blur variant (like CONSULTATION)
            "bg-white/80 backdrop-blur-xl shadow-[0_0_40px_rgba(255,255,255,0.4)] text-[#DC2626]": variant === 'white-blur',
            
            // Red solid variant (like HOW IT WORKS)
            "bg-[#DC2626] text-white shadow-[0_0_40px_rgba(220,38,38,0.5)]": variant === 'red-solid',
          },
          className
        )}
      >
        {/* Glow inner layer */}
        <div className={cn(
          "absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500",
          variant === 'white-blur' ? "bg-white" : "bg-[#B91C1C]"
        )} />
        
        <span className="relative z-10 flex items-center justify-center gap-1 font-bold tracking-widest text-[10px] md:text-[12px] uppercase text-center leading-tight px-4">
          {children}
          <motion.span
            animate={{ x: hovered ? 4 : 0, y: hovered ? -4 : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <ArrowUpRight size={16} strokeWidth={3} className={iconClassName} />
          </motion.span>
        </span>
      </Link>
    </motion.div>
  );
}
