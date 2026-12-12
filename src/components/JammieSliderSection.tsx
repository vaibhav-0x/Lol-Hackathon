import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Lightbulb,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { OFFICIAL_JAMMIE_URL, type BrandReceiptData } from '../types/receipt';

interface JammieSliderSectionProps {
  receipt: BrandReceiptData;
}

const JAMMIE_STEPS = [
  {
    num: '01',
    bg: 'bg-[#FFE45C]',
    title: 'UNDERSTAND YOUR BRAND',
    description:
      'Jammie reads available brand information, store content, advertising, customer feedback, and relevant rival information.',
    icon: Search,
  },
  {
    num: '02',
    bg: 'bg-[#FF8FAB]',
    title: 'GET FRESH MARKETING IDEAS',
    description: 'Jammie brings drafted advertising and marketing ideas tailored to the brand.',
    icon: Lightbulb,
  },
  {
    num: '03',
    bg: 'bg-[#8BD3F5]',
    title: 'REVIEW AND IMPROVE',
    description:
      "The brand team can approve, change, or send more complex work to Jammie's team.",
    icon: SlidersHorizontal,
  },
];

function buildPersonalisedHeadline(receipt: BrandReceiptData): string {
  const firstFlag = receipt.red_flags[0];
  if (firstFlag) {
    return `${firstFlag.title} Ready to turn this insight into scroll-stopping ads?`;
  }
  if (receipt.advertising_opportunity) {
    return `${receipt.advertising_opportunity} Ready to bring this idea to life?`;
  }
  return `${receipt.brand_name} already has personality — let's make sure the ads show it.`;
}

export function JammieSliderSection({ receipt }: JammieSliderSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const personalisedMessage = buildPersonalisedHeadline(receipt);

  const computeProgressFromClientX = (clientX: number): number => {
    const track = trackRef.current;
    if (!track) return 0;
    const rect = track.getBoundingClientRect();
    const knobPad = 30;
    const usableWidth = Math.max(1, rect.width - knobPad * 2);
    const raw = ((clientX - (rect.left + knobPad)) / usableWidth) * 100;
    return Math.max(0, Math.min(100, raw));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isCompleted) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    const next = computeProgressFromClientX(e.clientX);
    if (next >= 90) {
      setProgress(100);
      setIsCompleted(true);
      setIsDragging(false);
    } else {
      setProgress(next);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || isCompleted) return;
    const next = computeProgressFromClientX(e.clientX);
    if (next >= 90) {
      setProgress(100);
      setIsCompleted(true);
      setIsDragging(false);
    } else {
      setProgress(next);
    }
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (progress >= 88) {
      setProgress(100);
      setIsCompleted(true);
    } else {
      setProgress(0);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (isCompleted) {
      if (e.key === 'Home' || e.key === 'Escape') {
        e.preventDefault();
        handleReset();
      }
      return;
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(100, progress + 20);
      setProgress(next);
      if (next >= 100) setIsCompleted(true);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setProgress((prev) => Math.max(0, prev - 20));
    } else if (e.key === 'End' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setProgress(100);
      setIsCompleted(true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setProgress(0);
    }
  };

  const handleReset = () => {
    setIsCompleted(false);
    setIsDragging(false);
    setProgress(0);
  };

  return (
    <section
      aria-label="Level up your advertising with Jammie"
      className="w-full max-w-3xl mx-auto mt-12"
    >
      <div className="bg-[#181818] text-[#FFF9EF] rounded-3xl p-6 sm:p-10 border-[3px] border-[#181818] shadow-[8px_8px_0px_#FF6B35] space-y-7">
        {/* Personalised Marketing Opportunity */}
        <div className="bg-white/10 border-2 border-white/20 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4">
          <p className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#FFE45C] uppercase mb-1">
            TAILORED FOR {receipt.brand_name.toUpperCase()}
          </p>
          <p className="text-sm sm:text-base text-white font-medium leading-relaxed">
            {personalisedMessage}
          </p>
        </div>

        {/* Heading */}
        <div className="text-center space-y-2.5">
          <span className="inline-block bg-[#FF6B35] text-white border-2 border-white/25 px-3 py-0.5 rounded-lg font-sticker text-xs font-bold uppercase">
            NEXT LEVEL MARKETING
          </span>
          <h3 className="font-meme text-2xl sm:text-4xl tracking-tight text-white uppercase leading-tight text-balance">
            ENOUGH ROASTING.{' '}
            <span className="text-[#FFE45C]">LET&apos;S FIX THE ADS.</span>
          </h3>
          <p className="text-sm sm:text-base text-[#FFF9EF]/80 max-w-xl mx-auto font-medium">
            Your brand deserves better advertising. Let&apos;s make something people actually
            remember.
          </p>
        </div>

        {/* Interactive Draggable Slider */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-[10.5px] sm:text-xs font-mono font-bold tracking-[0.12em] uppercase px-1">
            <span className="text-[#FFF9EF]/85">CURRENT BRAND VIBES</span>
            <span className="text-[#FFE45C]">BETTER AD ENERGY</span>
          </div>

          <AnimatePresence mode="wait">
            {!isCompleted ? (
              <motion.div
                key="slider-track"
                initial={{ opacity: 0.9, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <div
                  ref={trackRef}
                  role="slider"
                  tabIndex={0}
                  aria-label="Slide to level up your brand advertising with Jammie"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progress)}
                  aria-valuetext={
                    progress >= 100
                      ? 'Main character energy unlocked'
                      : `${Math.round(progress)}% — slide right or press End to visit Jammie`
                  }
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  onKeyDown={handleKeyDown}
                  className="relative h-16 sm:h-[72px] rounded-2xl bg-[#2A2A2A] border-[2.5px] border-[#FFE45C] select-none touch-none cursor-grab active:cursor-grabbing overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B35]"
                >
                  {/* Animated Progress Fill */}
                  <div
                    className="absolute inset-y-0 left-0 bg-[#FF6B35]/45 transition-[width] duration-75 ease-out pointer-events-none"
                    style={{ width: `calc(${progress}% + ${progress > 0 ? 34 : 0}px)` }}
                  />

                  {/* Instruction Label */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-16">
                    <span
                      className="font-meme text-[11px] sm:text-sm tracking-[0.06em] text-[#FFE45C] uppercase text-center transition-opacity"
                      style={{ opacity: Math.max(0.15, 1 - progress / 65) }}
                    >
                      SLIDE TO LEVEL UP YOUR BRAND →
                    </span>
                  </div>

                  {/* Draggable Handle */}
                  <div
                    className="absolute top-1.5 bottom-1.5 w-14 sm:w-16 rounded-xl bg-[#FFE45C] border-2 border-[#181818] shadow-[3px_3px_0px_#181818] flex items-center justify-center text-[#181818] pointer-events-none"
                    style={{
                      left: `calc(6px + ${progress} * (100% - 76px) / 100)`,
                      transition: isDragging ? 'none' : 'left 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <ArrowRight className="w-6 h-6" strokeWidth={3} aria-hidden="true" />
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="slider-complete"
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#FFE45C] text-[#181818] rounded-2xl p-6 text-center space-y-4 border-[2.5px] border-[#181818] shadow-[5px_5px_0px_#FF6B35]"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#68B984] border-2 border-[#181818] text-[#181818] shadow-[3px_3px_0px_#181818]">
                  <CheckCircle2 className="w-6 h-6" strokeWidth={2.5} aria-hidden="true" />
                </div>

                <div className="space-y-1">
                  <p className="font-meme text-xl sm:text-2xl text-[#181818] uppercase">
                    MAIN CHARACTER ENERGY UNLOCKED.
                  </p>
                  <p className="text-sm font-medium text-[#181818]/80 max-w-md mx-auto">
                    Ready to turn brand personality into memorable advertising? Head over to
                    Jammie&apos;s official website.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <a
                    href={OFFICIAL_JAMMIE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-meme tracking-wide text-white bg-[#FF6B35] hover:bg-[#e85a27] rounded-xl comic-btn whitespace-nowrap"
                  >
                    <span>TAKE ME TO JAMMIE</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={2.8} aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 text-xs sm:text-sm font-bold text-[#181818] bg-white rounded-xl comic-btn cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset Slider</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Accessible Ordinary Clickable CTA Alternative */}
          {!isCompleted && (
            <div className="flex justify-center pt-1">
              <a
                href={OFFICIAL_JAMMIE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-[#181818] bg-white hover:bg-[#FFE45C] border-2 border-[#181818] shadow-[3px_3px_0px_#FF6B35] rounded-xl transition-colors whitespace-nowrap"
              >
                <span>Prefer clicking? Take me to Jammie</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#FF6B35]" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* 3 Illustrated Steps Explaining What Happens on Jammie */}
        <div className="pt-6 border-t-2 border-dashed border-white/15">
          <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#FFE45C] uppercase text-center mb-5">
            WHAT HAPPENS ON JAMMIE
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {JAMMIE_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="bg-white/6 border-2 border-white/15 rounded-2xl p-4 sm:p-5 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-bold text-[#181818] ${step.bg} border border-[#181818] px-2 py-0.5 rounded tabular-nums`}
                    >
                      {step.num}
                    </span>
                    <Icon className="w-4 h-4 text-[#FFE45C]" aria-hidden="true" />
                  </div>
                  <h4 className="font-display text-sm font-bold text-white tracking-tight">
                    {step.title}
                  </h4>
                  <p className="text-xs text-[#FFF9EF]/80 leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
          <p className="text-[11px] text-[#FFF9EF]/60 text-center mt-4">
            Opens Jammie&apos;s official website (jammie.ai) in a new tab. BrandLOL does not
            automatically transfer your receipt or change any live ads without your team&apos;s
            approval.
          </p>
        </div>
      </div>
    </section>
  );
}
