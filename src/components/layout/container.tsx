import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('mx-auto w-full max-w-[1400px] px-6 lg:px-12', className)}>
      {children}
    </div>
  );
}
