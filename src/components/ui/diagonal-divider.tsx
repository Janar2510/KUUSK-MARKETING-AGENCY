'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface DiagonalDividerProps {
  direction?: 'up' | 'down';
  className?: string;
  color?: string;
}

export function DiagonalDivider({ direction = 'down', className, color = "#0A0A0A" }: DiagonalDividerProps) {
  return (
    <div 
      className={cn(
        "relative w-full h-[15vw] pointer-events-none z-10", 
        direction === 'down' ? "-mb-[15vw]" : "-mt-[15vw]",
        className
      )}
      style={{
        clipPath: direction === 'down' 
          ? 'polygon(0 0, 100% 0, 100% 100%, 0 0)' 
          : 'polygon(0 100%, 100% 0, 100% 100%, 0 100%)',
        backgroundColor: color
      }}
    />
  );
}
