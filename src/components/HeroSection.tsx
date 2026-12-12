import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { HeroCartoonPrinterSvg } from './MemeIllustrations';

interface HeroSectionProps {
  brandInput: string;
  onBrandInputChange: (val: string) => void;
  onSubmit: (overrideBrand?: string) => void;
  isLoading: boolean;
  validationError: string | null;
}

export function HeroSection({
  brandInput,
  onBrandInputChange,
  onSubmit,
  isLoading,
  validationError,
}: HeroSectionProps) {
  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoading) {
      onSubmit();
    }
  };

  return (
    <section id="top" className="relative pt-10 pb-14 sm:pt-16 sm:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Expressive Headline + Direct Roast Input */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 bg-[#8BD3F5] border-2 border-[#181818] shadow-[3px_3px_0px_#181818] px-3.5 py-1.5 rounded-lg -rotate-1">
              <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.12em] text-[#181818] uppercase">
                THE INTERNET&apos;S BRAND REALITY CHECK
              </span>
            </div>

            <h1 className="font-meme uppercase tracking-[-0.02em] text-[#181818] leading-[1.08] text-[clamp(2.25rem,4.7vw,3.85rem)] text-balance">
              YOUR BRAND LOOKS PERFECT...
              <span className="block mt-2.5">
                UNTIL AI{' '}
                <span className="inline-block bg-[#FFE45C] text-[#181818] border-[3px] border-[#181818] shadow-[5px_5px_0px_#181818] px-3 py-0.5 -rotate-1 mt-1">
                  PRINTS THE RECEIPT.
                </span>
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#181818]/80 font-medium leading-relaxed max-w-xl">
              Enter any brand. Get a hilarious receipt, genuine marketing insights, and a little
              reality check. No login. No boring forms.
            </p>

            {/* Hero Direct Brand Roast Input */}
            <form onSubmit={handleHeroSubmit} noValidate className="max-w-xl space-y-2.5 pt-1">
              <label htmlFor="hero-brand-input" className="sr-only">
                Enter a brand name or website
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="hero-brand-input"
                  type="text"
                  value={brandInput}
                  onChange={(e) => onBrandInputChange(e.target.value)}
                  placeholder="Enter a brand name or website..."
                  disabled={isLoading}
                  maxLength={200}
                  autoComplete="off"
                  className="flex-1 min-w-0 bg-white border-[2.5px] border-[#181818] shadow-[4px_4px_0px_#181818] focus:shadow-[6px_6px_0px_#181818] focus:bg-[#FFF9EF] focus:outline-none rounded-xl px-4 py-3.5 text-base font-medium text-[#181818] placeholder:text-[#181818]/45 transition-all disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-meme tracking-wide text-white bg-[#FF6B35] hover:bg-[#e85a27] rounded-xl comic-btn whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>PRINTING...</span>
                    </>
                  ) : (
                    <>
                      <span>ROAST MY BRAND</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={2.6} aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>

              {validationError && (
                <p role="alert" className="text-sm font-bold text-[#F07167]">
                  {validationError}
                </p>
              )}

              <p className="font-sticker text-sm text-[#181818]/75 pt-0.5">
                Don&apos;t worry. We roast with love. ·{' '}
                <span className="font-mono text-xs uppercase text-[#FF6B35] font-bold">
                  Your Brand, Exposed (With Love!)
                </span>
              </p>
            </form>
          </motion.div>

          {/* Right Large Cartoon Printer + 5 Floating Meme Stickers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[390px] py-8 px-4 flex justify-center">
              {/* Sticker 1: BRAND VIBES */}
              <motion.span
                initial={{ opacity: 0, rotate: -10, scale: 0.9 }}
                animate={{ opacity: 1, rotate: -6, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.35 }}
                className="absolute top-1 left-1 sm:-left-3 z-20 bg-[#FFE45C] border-2 border-[#181818] shadow-[3px_3px_0px_#181818] px-3 py-1 rounded-lg font-sticker text-xs font-bold text-[#181818]"
              >
                BRAND VIBES
              </motion.span>

              {/* Sticker 2: REAL TALK */}
              <motion.span
                initial={{ opacity: 0, rotate: 10, scale: 0.9 }}
                animate={{ opacity: 1, rotate: 5, scale: 1 }}
                transition={{ delay: 0.28, duration: 0.35 }}
                className="absolute top-8 right-0 sm:-right-4 z-20 bg-[#FF8FAB] border-2 border-[#181818] shadow-[3px_3px_0px_#181818] px-3 py-1 rounded-lg font-sticker text-xs font-bold text-[#181818]"
              >
                REAL TALK
              </motion.span>

              {/* Sticker 3: GREEN FLAGS */}
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.35 }}
                className="absolute top-1/2 -left-1 sm:-left-6 z-20 bg-[#68B984] border-2 border-[#181818] shadow-[3px_3px_0px_#181818] px-3 py-1 rounded-lg font-sticker text-xs font-bold text-[#181818] -rotate-3"
              >
                GREEN FLAGS ✓
              </motion.span>

              {/* Sticker 4: MARKETING CHECK */}
              <motion.span
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.42, duration: 0.35 }}
                className="absolute bottom-20 right-0 sm:-right-5 z-20 bg-[#8BD3F5] border-2 border-[#181818] shadow-[3px_3px_0px_#181818] px-3 py-1 rounded-lg font-sticker text-xs font-bold text-[#181818] rotate-3"
              >
                MARKETING CHECK
              </motion.span>

              {/* Sticker 5: NO CAP */}
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.48, duration: 0.35 }}
                className="absolute bottom-2 left-6 sm:left-4 z-20 bg-[#C8B6FF] border-2 border-[#181818] shadow-[3px_3px_0px_#181818] px-3.5 py-1 rounded-lg font-sticker text-xs font-bold text-[#181818] -rotate-2"
              >
                NO CAP
              </motion.span>

              <motion.div
                whileHover={{ rotate: -1, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="relative z-10 w-full flex justify-center"
              >
                <HeroCartoonPrinterSvg className="w-[290px] sm:w-[330px] h-auto" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
