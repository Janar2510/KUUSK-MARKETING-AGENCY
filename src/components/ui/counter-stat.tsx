'use client';

import { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

export function CounterStat({
  value,
  label,
}: {
  value: string; // e.g., "260", "3x", "22%"
  label: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      // Actual number counting logic could be added here, 
      // but for strings like "3x", keeping it simple and just revealing it cleanly works better.
    }
  }, [isInView, hasAnimated]);

  return (
    <div ref={ref} className="flex flex-col border-b border-[#1F2937]/50 py-6 last:border-b-0">
      <div className="flex items-baseline gap-6">
        <span className="font-heading text-6xl text-[#DC2626] font-bold tracking-tight w-24">
          {hasAnimated ? value : '0'}
        </span>
        <span className="text-[#9CA3AF] text-sm tracking-widest uppercase flex-1 max-w-[200px]">
          {label}
        </span>
      </div>
    </div>
  );
}
