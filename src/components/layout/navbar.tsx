'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useDictionary } from '@/components/providers/dictionary-provider';

export function Navbar() {
  const pathname = usePathname();
  const dict = useDictionary();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentLang = pathname.startsWith('/en') ? 'en' : 'et';
  const toggleLang = currentLang === 'en' ? 'et' : 'en';
  // If we are at /en/foo, toggling gives /et/foo
  const togglePath = pathname.replace(`/${currentLang}`, `/${toggleLang}`);

  const links = [
    { href: `/${currentLang}/veebidisain`, label: dict.navigation?.webdesign },
    { href: `/${currentLang}/arendus`, label: dict.navigation?.appEngineering },
    { href: `/${currentLang}/fotograafia`, label: dict.navigation?.productPhotography },
    { href: `/${currentLang}/ugc`, label: dict.navigation?.ugc },
    { href: `/${currentLang}/turundus`, label: dict.navigation?.marketing },
    { href: `/${currentLang}/sundmused`, label: dict.navigation?.eventProduction },
    { href: `/${currentLang}/portfolio`, label: dict.navigation?.portfolio },
    { href: `/${currentLang}/meist`, label: dict.navigation?.about },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 flex items-center justify-between transition-all duration-300',
          isScrolled ? 'px-6 py-4' : 'px-8 py-8'
        )}
      >
        <div
          className={cn(
            'flex w-full items-center justify-between transition-colors duration-300',
            isScrolled ? 'glass-surface px-6 py-3 rounded-full mx-auto max-w-6xl' : 'max-w-[1400px] mx-auto'
          )}
        >
          {/* Logo */}
          <Link href={`/${currentLang}`} className="z-50">
            <img 
              src="/images/logo/Logo.png" 
              alt="6K Agency" 
              className="h-10 md:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-[11px] font-semibold tracking-widest uppercase transition-colors',
                  pathname.startsWith(link.href) ? 'text-[#DC2626]' : 'text-[#9CA3AF] hover:text-[#FAFAFA]'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-6 z-50">
            <Link 
              href={togglePath}
              className="text-[11px] font-bold tracking-widest text-[#9CA3AF] hover:text-[#FAFAFA]"
            >
              {currentLang.toUpperCase()}
            </Link>

            <Link
              href={`/${currentLang}/kontakt`}
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 bg-[#DC2626] text-white text-[11px] font-bold tracking-widest uppercase hover:bg-[#991B1B] transition-colors rounded-none"
            >
              {dict.cta?.contactUs}
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-[#FAFAFA]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#0A0A0A] flex flex-col pt-32 px-8 pb-12"
          >
            <nav className="flex flex-col gap-6">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-heading text-4xl tracking-wider text-[#9CA3AF] hover:text-[#FAFAFA] uppercase"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto">
              <Link
                href={`/${currentLang}/kontakt`}
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center px-6 py-4 bg-[#DC2626] text-white text-[13px] font-bold tracking-widest uppercase rounded-none"
              >
                {dict.cta?.startProject}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
