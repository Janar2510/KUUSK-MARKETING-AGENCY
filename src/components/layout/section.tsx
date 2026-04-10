import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  variant?: 'dark' | 'light' | 'charcoal';
  id?: string;
}

export function Section({ children, className, variant = 'dark', id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-20 lg:py-32 overflow-hidden',
        {
          'bg-[#0A0A0A] text-[#FAFAFA]': variant === 'dark',
          'bg-[#F5F5F0] text-[#111111]': variant === 'light',
          'bg-[#111111] text-[#FAFAFA]': variant === 'charcoal',
        },
        className
      )}
    >
      {children}
    </section>
  );
}
