'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useDictionary } from '@/components/providers/dictionary-provider';
import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  const pathname = usePathname();
  const dict = useDictionary();
  const currentLang = pathname.startsWith('/en') ? 'en' : 'et';
  const currentYear = new Date().getFullYear();

  const f = (dict as any).footer || {};
  const nav = (dict as any).navigation || {};

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSent, setNewsletterSent] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSent(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#0A0A0A] pt-10 pb-8 px-8 md:px-16">
      {/* 3-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-start">

        {/* Col 1 — Brand */}
        <div className="flex flex-col gap-3">
          <Link href={`/${currentLang}`} className="flex items-baseline gap-0.5 group w-max mb-2">
            <img 
              src="/images/logo/Logo.png" 
              alt="6K Agency" 
              className="h-10 md:h-12 w-auto object-contain opacity-90 group-hover:opacity-100 transition-opacity"
            />
          </Link>
        </div>

        {/* Col 2 — Nav links */}
        <div className="flex flex-col gap-3">
          <Link
            href={`/${currentLang}/veebidisain`}
            className="text-[#9CA3AF] hover:text-[#FAFAFA] text-[11px] tracking-[0.15em] uppercase transition-colors w-max"
          >
            {f.links?.whatWeDo || 'WHAT WE DO'}
          </Link>
          <Link
            href={`/${currentLang}/veebidisain`}
            className="text-[#9CA3AF] hover:text-[#FAFAFA] text-[11px] tracking-[0.15em] uppercase transition-colors w-max"
          >
            {f.links?.howWeWork || 'HOW WE WORK'}
          </Link>
          <Link
            href={`/${currentLang}/portfolio`}
            className="text-[#9CA3AF] hover:text-[#FAFAFA] text-[11px] tracking-[0.15em] uppercase transition-colors w-max"
          >
            {f.links?.portfolio || 'PORTFOLIO'}
          </Link>
        </div>

        {/* Col 3 — Newsletter */}
        <div className="flex flex-col gap-4">
          <span className="text-[#DC2626] text-[11px] tracking-[0.2em] uppercase font-bold">
            {f.newsletter || 'SIGN UP TO OUR NEWSLETTER'}
          </span>
          {newsletterSent ? (
            <p className="text-[#9CA3AF] text-[11px] tracking-[0.15em] uppercase">
              ✓ SUBSCRIBED
            </p>
          ) : (
            <form onSubmit={handleNewsletter} className="flex items-center border-b border-white/20 pb-2 gap-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={e => setNewsletterEmail(e.target.value)}
                placeholder={f.newsletterPlaceholder || 'email'}
                className="flex-1 bg-transparent text-[#9CA3AF] text-[13px] placeholder-[#4B5563] focus:outline-none focus:placeholder-[#6B7280] transition-colors"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="text-[#9CA3AF] hover:text-[#FAFAFA] transition-colors shrink-0 flex items-center justify-center"
              >
                <ArrowUpRight size={18} strokeWidth={1.5} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mt-10 pt-6 border-t border-white/5">
        <p className="text-[#FAFAFA]/20 text-[9px] tracking-[0.2em] uppercase">
          © {currentYear} 6K Marketing Agency
        </p>
        <div className="flex items-center gap-6">
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FAFAFA]/20 hover:text-[#FAFAFA]/60 text-[9px] tracking-[0.2em] uppercase transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FAFAFA]/20 hover:text-[#FAFAFA]/60 text-[9px] tracking-[0.2em] uppercase transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
