'use client';

import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

export function Button({
  children,
  className,
  variant = 'primary',
  size = 'default',
  ...props
}: HTMLMotionProps<"button"> & {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'default' | 'lg' | 'sm';
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'inline-flex items-center justify-center font-bold uppercase tracking-widest transition-colors',
        {
          'bg-[#DC2626] text-white hover:bg-[#991B1B]': variant === 'primary',
          'border border-[#1F2937] bg-transparent text-[#FAFAFA] hover:border-[#DC2626] hover:bg-[#DC2626]/10': variant === 'outline',
          'bg-transparent text-[#9CA3AF] hover:text-[#FAFAFA] hover:bg-white/5': variant === 'ghost',
          
          'px-6 py-3 text-[11px]': size === 'default',
          'px-8 py-4 text-[13px]': size === 'lg',
          'px-4 py-2 text-[10px]': size === 'sm',
        },
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
