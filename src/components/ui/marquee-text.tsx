import React from 'react';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

export function MarqueeText({
  children,
  className,
  speed = '40s'
}: {
  children: ReactNode;
  className?: string;
  speed?: string;
}) {
  return (
    <div className={cn("flex overflow-hidden whitespace-nowrap", className)}>
      <div 
        className="flex min-w-full shrink-0 animate-[marquee_var(--speed)_linear_infinite] group-hover:[animation-play-state:paused]"
        style={{ '--speed': speed } as React.CSSProperties}
      >
        {children}
        {/* Render again to ensure seamless loop */}
        {children}
      </div>
      <div 
        className="flex min-w-full shrink-0 animate-[marquee_var(--speed)_linear_infinite] group-hover:[animation-play-state:paused]"
        style={{ '--speed': speed } as React.CSSProperties}
        aria-hidden="true"
      >
        {children}
        {children}
      </div>
    </div>
  );
}
