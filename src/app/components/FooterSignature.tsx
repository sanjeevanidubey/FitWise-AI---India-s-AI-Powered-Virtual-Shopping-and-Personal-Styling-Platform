'use client';

import { Sparkles } from 'lucide-react';

export default function FooterSignature() {
  return (
    <div className="relative inline-flex items-center gap-3 bg-gradient-to-r from-rosegold/10 via-gold/5 to-rosegold/10 border border-rosegold/30 rounded-2xl px-6 py-3 shadow-lg shadow-rosegold/10 group hover:border-gold/50 hover:shadow-gold/15 transition-all duration-500 overflow-hidden">
      {/* Animated shimmer sweep */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-in-out" />
      
      <Sparkles className="w-4 h-4 text-gold animate-pulse relative z-10" />
      <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-[0.2em] text-luxury-text/80 relative z-10">
        Developed & Engineered by{' '}
        <span className="bg-gradient-to-r from-rosegold via-gold to-rosegold bg-clip-text text-transparent font-extrabold bg-[length:200%_100%] animate-shimmer-text">
          Sanjeevani Dubey
        </span>
      </span>
      <Sparkles className="w-4 h-4 text-rosegold animate-pulse relative z-10" />
    </div>
  );
}
