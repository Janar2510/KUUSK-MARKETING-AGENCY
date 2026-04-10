'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useDictionary } from '@/components/providers/dictionary-provider';
import { CircularButton } from './circular-button';

export function ContactForm() {
  const dict = useDictionary();
  const c = (dict as any).contact || {};

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => setStatus('success'), 1500);
  };

  if (status === 'success') {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <h2 className="font-heading text-[12vw] leading-none text-[#FAFAFA] uppercase">
            MESSAGE<br />RECEIVED.
          </h2>
          <p className="text-[#9CA3AF] uppercase tracking-[0.3em] text-sm mt-6">
            We will respond shortly.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <section className="relative bg-[#0A0A0A] overflow-hidden">
      {/* ── Top bar ─────────────────────────────── */}
      <div className="flex items-center justify-between px-8 md:px-16 pt-10 pb-0">
        <span className="text-[#9CA3AF] text-[10px] tracking-[0.25em] uppercase font-medium">
          {c.sectionLabel || '/CONTACT US'}
        </span>
        <span className="text-[#9CA3AF] text-[10px] tracking-[0.15em] uppercase hidden md:block">
          {c.tagline || 'TAKE THE FIRST STEP TOWARD EFFECTIVE MARKETING'}
        </span>
      </div>

      {/* ── Main form grid ────────────────────── */}
      <form onSubmit={handleSubmit} className="px-6 md:px-14 pt-6 pb-0 relative z-10">

        {/* Line 1 — HELLO, (no input) */}
        <div className="flex flex-col md:flex-row md:items-baseline border-b border-white/10 py-3 md:py-2">
          <span className="font-heading text-[13vw] md:text-[10vw] leading-none text-[#FAFAFA] uppercase whitespace-nowrap shrink-0 mr-6">
            {c.line1 || 'HELLO,'}
          </span>
        </div>

        {/* Line 2 — MY NAME IS + name input */}
        <div className="flex flex-col md:flex-row md:items-baseline border-b border-white/10 py-3 md:py-2 gap-4 md:gap-0">
          <span className="font-heading text-[13vw] md:text-[10vw] leading-none text-[#FAFAFA] uppercase whitespace-nowrap shrink-0 mr-6">
            {c.line2 || 'MY NAME IS'}
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder={c.namePlaceholder || 'name'}
            className="flex-1 bg-transparent text-[#9CA3AF] text-lg md:text-xl placeholder-[#4B5563] focus:outline-none focus:placeholder-[#6B7280] transition-colors pb-1 md:pb-0 min-w-0"
          />
        </div>

        {/* Line 3 — HERE IS MY EMAIL + email input */}
        <div className="flex flex-col md:flex-row md:items-baseline border-b border-white/10 py-3 md:py-2 gap-4 md:gap-0">
          <span className="font-heading text-[13vw] md:text-[10vw] leading-none text-[#FAFAFA] uppercase whitespace-nowrap shrink-0 mr-6">
            {c.line3 || 'HERE IS MY EMAIL'}
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder={c.emailPlaceholder || 'email'}
            className="flex-1 bg-transparent text-[#9CA3AF] text-lg md:text-xl placeholder-[#4B5563] focus:outline-none focus:placeholder-[#6B7280] transition-colors pb-1 md:pb-0 min-w-0"
          />
        </div>

        {/* Line 4 — I'M LOOKING FOR + select */}
        <div className="flex flex-col md:flex-row md:items-baseline border-b border-white/10 py-3 md:py-2 gap-4 md:gap-0">
          <span className="font-heading text-[13vw] md:text-[10vw] leading-none text-[#FAFAFA] uppercase whitespace-nowrap shrink-0 mr-6">
            {c.line4 || "I'M LOOKING FOR"}
          </span>
          <div className="flex-1 relative min-w-0">
            <select
              required
              value={service}
              onChange={e => setService(e.target.value)}
              className="w-full bg-transparent text-[#4B5563] text-lg md:text-xl focus:outline-none appearance-none cursor-pointer pb-1 md:pb-0 pr-8 focus:text-[#9CA3AF] transition-colors"
            >
              <option value="" disabled>{c.servicePlaceholder || 'what service are you looking for?'}</option>
              {(c.services || ['Web Design', 'Development', 'Marketing', 'Photography', 'UGC', 'Events']).map((s: string) => (
                <option key={s} value={s} className="bg-[#0A0A0A] text-[#FAFAFA]">
                  {s}
                </option>
              ))}
            </select>
            {/* Custom chevron */}
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[#4B5563] pointer-events-none text-sm">▾</span>
          </div>
        </div>

        {/* ── Bottom bar — direct contact + CTA ── */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between pt-8 pb-6 gap-6">
          {/* Left: prefer to text */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <span className="text-[#6B7280] text-[11px] tracking-[0.2em] uppercase whitespace-nowrap">
              {c.directLabel || 'PREFER TO TEXT US DIRECTLY?'}
            </span>
            <div className="flex items-center gap-6">
              <a
                href={`mailto:${c.email || 'hello@6k.ee'}`}
                className="text-[#9CA3AF] hover:text-[#FAFAFA] text-[11px] tracking-widest transition-colors uppercase"
              >
                {c.email || 'hello@6k.ee'}
              </a>
              <a
                href={`tel:${(c.phone || '+372 5555 5555').replace(/\s/g, '')}`}
                className="text-[#9CA3AF] hover:text-[#FAFAFA] text-[11px] tracking-widest transition-colors uppercase"
              >
                {c.phone || '+372 5555 5555'}
              </a>
            </div>
          </div>

          {/* Right: CTA button */}
          <div className="flex justify-end shrink-0">
            {status === 'submitting' ? (
              <div className="w-32 h-32 rounded-full border-2 border-[#DC2626] border-t-transparent animate-spin" />
            ) : (
              <button type="submit" className="relative focus:outline-none">
                <CircularButton href="#" variant="red-solid" size="md">
                  {c.ctaButton || 'STRATEGY CALL'}
                </CircularButton>
              </button>
            )}
          </div>
        </div>
      </form>

      {/* ── White glow drip ─────────────────────── */}
      <div
        aria-hidden="true"
        className="relative w-full h-48 md:h-64 overflow-hidden pointer-events-none mt-0"
      >
        {/* Multiple layered blobs for depth */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[140%] h-[160%]"
          style={{
            background: 'radial-gradient(ellipse 80% 70% at 50% 100%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.5) 30%, rgba(255,255,255,0.1) 60%, transparent 80%)',
            filter: 'blur(2px)',
          }}
        />
        {/* Finger-like tendrils — subtle dark masks */}
        {[10, 20, 33, 45, 55, 65, 78, 88].map((pos, i) => (
          <div
            key={i}
            aria-hidden="true"
            className="absolute bottom-0"
            style={{
              left: `${pos}%`,
              width: `${6 + (i % 3) * 2}%`,
              height: `${55 + (i % 4) * 15}%`,
              background: 'linear-gradient(to top, #0A0A0A 0%, transparent 100%)',
              borderRadius: '50% 50% 0 0 / 80% 80% 0 0',
              filter: 'blur(8px)',
            }}
          />
        ))}
      </div>
    </section>
  );
}
