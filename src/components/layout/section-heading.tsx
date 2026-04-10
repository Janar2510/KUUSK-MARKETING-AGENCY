import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string | ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className,
  dark = true,
}: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-4 mb-20', align === 'center' ? 'items-center text-center mx-auto' : '', className)}>
      {eyebrow && (
        <span className="font-heading text-[12px] tracking-[0.2em] text-[#DC2626] uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className={cn("font-heading text-5xl md:text-7xl lg:text-8xl leading-[0.85] uppercase", dark ? "text-[#FAFAFA]" : "text-[#111111]")}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-4 text-base md:text-lg max-w-2xl", dark ? "text-[#9CA3AF]" : "text-[#4B5563]")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
