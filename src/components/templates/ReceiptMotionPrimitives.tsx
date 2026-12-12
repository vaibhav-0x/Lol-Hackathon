import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import type { BrandReceiptData, ReceiptTemplateId } from '../../types/receipt';

export type ReceiptRenderMode = 'animated' | 'static';

export interface TemplateSharedProps {
  receipt: BrandReceiptData;
  mode?: ReceiptRenderMode;
  verdictRevealed?: boolean;
  onRevealVerdict?: () => void;
}

const SMOOTH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function useReceiptMotion(mode: ReceiptRenderMode = 'animated') {
  const prefersReduced = useReducedMotion();
  const isAnimated = mode === 'animated' && !prefersReduced;
  return { isAnimated, isStatic: mode === 'static' };
}

interface PaperUnfoldShellProps {
  templateId: ReceiptTemplateId;
  mode?: ReceiptRenderMode;
  children: React.ReactNode;
  className?: string;
}

/**
 * Gives every receipt template its signature physical entrance (420–620ms)
 * while remaining crisp & instant in static capture mode or reduced-motion mode.
 */
export function PaperUnfoldShell({
  templateId,
  mode = 'animated',
  children,
  className = '',
}: PaperUnfoldShellProps) {
  const { isAnimated } = useReceiptMotion(mode);

  if (!isAnimated) {
    return <div className={className}>{children}</div>;
  }

  let initial: Record<string, number | string> = { opacity: 0, y: -22, scaleY: 0.92 };
  let animate: Record<string, number | string> = { opacity: 1, y: 0, scaleY: 1 };
  let style: React.CSSProperties = { transformOrigin: 'top center' };
  let duration = 0.54;

  switch (templateId) {
    case 'cafe':
      // Prints smoothly downward like thermal receipt paper
      initial = { opacity: 0, y: -36, scaleY: 0.86 };
      animate = { opacity: 1, y: 0, scaleY: 1 };
      style = { transformOrigin: 'top center' };
      duration = 0.58;
      break;
    case 'wedding':
      // Opens like a card unfolding
      initial = { opacity: 0, scale: 0.92, y: 14 };
      animate = { opacity: 1, scale: 1, y: 0 };
      style = { transformOrigin: 'center center' };
      duration = 0.54;
      break;
    case 'doctor':
      // Prescription pad slides crisply into view
      initial = { opacity: 0, x: -24, y: 12 };
      animate = { opacity: 1, x: 0, y: 0 };
      duration = 0.5;
      break;
    case 'movie':
      // Ticket slides smoothly out of the dispenser
      initial = { opacity: 0, y: -30, scale: 0.96 };
      animate = { opacity: 1, y: 0, scale: 1 };
      style = { transformOrigin: 'top center' };
      duration = 0.52;
      break;
    case 'boarding':
      // Boarding pass glides horizontally into view
      initial = { opacity: 0, x: -34 };
      animate = { opacity: 1, x: 0 };
      duration = 0.52;
      break;
    case 'newspaper':
      // Newspaper unfolds cleanly from center fold
      initial = { opacity: 0, scaleY: 0.78, scaleX: 0.96 };
      animate = { opacity: 1, scaleY: 1, scaleX: 1 };
      style = { transformOrigin: 'center center' };
      duration = 0.58;
      break;
    case 'invoice':
      // Crisp boutique receipt bounce-in
      initial = { opacity: 0, y: 20, scale: 0.95 };
      animate = { opacity: 1, y: 0, scale: 1 };
      duration = 0.48;
      break;
    case 'fortune':
      // Fortune card flips smoothly into view
      initial = { opacity: 0, rotateY: -72, scale: 0.94 };
      animate = { opacity: 1, rotateY: 0, scale: 1 };
      style = { transformOrigin: 'center center' };
      duration = 0.62;
      break;
  }

  return (
    <motion.div
      initial={initial}
      animate={animate}
      transition={{ duration, ease: SMOOTH_EASE }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface InteractiveCartoonProps {
  mode?: ReceiptRenderMode;
  children: React.ReactNode;
  burstLabel?: string;
  className?: string;
}

/**
 * Pops cartoon illustration into view on load and triggers a playful
 * hop + comic spark pop when clicked (zero interference with PNG export).
 */
export function InteractiveCartoon({
  mode = 'animated',
  children,
  burstLabel = 'POP!',
  className = '',
}: InteractiveCartoonProps) {
  const { isAnimated, isStatic } = useReceiptMotion(mode);
  const [boopCount, setBoopCount] = useState(0);
  const [showSpark, setShowSpark] = useState(false);

  if (isStatic) {
    return <div className={`inline-flex items-center justify-center ${className}`}>{children}</div>;
  }

  const handleBoop = () => {
    setBoopCount((c) => c + 1);
    setShowSpark(true);
    window.setTimeout(() => setShowSpark(false), 480);
  };

  return (
    <motion.button
      type="button"
      onClick={handleBoop}
      title="Tap for a playful reaction"
      aria-label="Animate cartoon illustration"
      initial={isAnimated ? { opacity: 0, scale: 0.72, y: 8 } : false}
      animate={
        boopCount > 0 && isAnimated
          ? { opacity: 1, scale: [1, 1.14, 0.95, 1.04, 1], rotate: [0, -6, 6, -2, 0], y: [0, -6, 0] }
          : { opacity: 1, scale: 1, y: 0 }
      }
      whileHover={isAnimated ? { scale: 1.06, rotate: -2 } : undefined}
      whileTap={isAnimated ? { scale: 0.94 } : undefined}
      transition={{ duration: boopCount > 0 ? 0.36 : 0.44, delay: boopCount > 0 ? 0 : 0.14, ease: SMOOTH_EASE }}
      className={`relative inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35] rounded-xl ${className}`}
    >
      {children}
      <AnimatePresence>
        {showSpark && isAnimated && (
          <motion.span
            key={boopCount}
            aria-hidden="true"
            initial={{ opacity: 0, y: 4, scale: 0.6 }}
            animate={{ opacity: 1, y: -16, scale: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.8 }}
            transition={{ duration: 0.28, ease: SMOOTH_EASE }}
            className="pointer-events-none absolute -top-2 -right-2 bg-[#FFE45C] text-[#181818] border-2 border-[#181818] px-1.5 py-0.5 rounded-md font-sticker text-[10px] font-bold shadow-[2px_2px_0px_#181818] whitespace-nowrap z-20"
          >
            {burstLabel}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

interface AnimatedHeadlineProps {
  mode?: ReceiptRenderMode;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}

export function AnimatedHeadline({
  mode = 'animated',
  delay = 0.18,
  className = '',
  children,
}: AnimatedHeadlineProps) {
  const { isAnimated } = useReceiptMotion(mode);
  if (!isAnimated) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.42, delay, ease: SMOOTH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface InteractiveStickerProps {
  mode?: ReceiptRenderMode;
  delay?: number;
  rotate?: number;
  className?: string;
  children: React.ReactNode;
}

/**
 * Reveals stickers with a crisp scale pop and adds a playful hover tilt/lift (160ms).
 */
export function InteractiveSticker({
  mode = 'animated',
  delay = 0.24,
  rotate = -2,
  className = '',
  children,
}: InteractiveStickerProps) {
  const { isAnimated } = useReceiptMotion(mode);

  if (!isAnimated) {
    return (
      <span
        className={`inline-block ${className}`}
        style={{ transform: `rotate(${rotate}deg)` }}
      >
        {children}
      </span>
    );
  }

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.65, rotate: rotate - 8 }}
      animate={{ opacity: 1, scale: 1, rotate }}
      whileHover={{ scale: 1.09, rotate: rotate * -1.4, y: -2 }}
      transition={{ duration: 0.26, delay, ease: SMOOTH_EASE }}
      className={`inline-block cursor-default select-none ${className}`}
    >
      {children}
    </motion.span>
  );
}

interface SpeechBubbleRevealProps {
  mode?: ReceiptRenderMode;
  index?: number;
  className?: string;
  children: React.ReactNode;
}

/**
 * Reveals receipt insight blocks / speech bubbles sequentially one after another.
 */
export function SpeechBubbleReveal({
  mode = 'animated',
  index = 0,
  className = '',
  children,
}: SpeechBubbleRevealProps) {
  const { isAnimated } = useReceiptMotion(mode);
  if (!isAnimated) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.34, delay: 0.22 + index * 0.09, ease: SMOOTH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StampRevealProps {
  mode?: ReceiptRenderMode;
  delay?: number;
  rotate?: number;
  className?: string;
  children: React.ReactNode;
}

/**
 * Crisp stamp-down effect for Doctor Prescription and Airline Boarding Pass stamps.
 */
export function StampReveal({
  mode = 'animated',
  delay = 0.45,
  rotate = -6,
  className = '',
  children,
}: StampRevealProps) {
  const { isAnimated } = useReceiptMotion(mode);

  if (!isAnimated) {
    return (
      <div className={className} style={{ transform: `rotate(${rotate}deg)` }}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.65, rotate: rotate - 12 }}
      animate={{ opacity: 1, scale: 1, rotate }}
      whileHover={{ scale: 1.07, rotate: rotate + 3 }}
      transition={{ duration: 0.32, delay, ease: SMOOTH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedDottedLineProps {
  mode?: ReceiptRenderMode;
  delay?: number;
  className?: string;
}

export function AnimatedDottedLine({
  mode = 'animated',
  delay = 0.2,
  className = 'border-b-[1.5px] border-dashed border-[#C7BCA9]',
}: AnimatedDottedLineProps) {
  const { isAnimated } = useReceiptMotion(mode);
  if (!isAnimated) return <div aria-hidden="true" className={`w-full ${className}`} />;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.3 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{ duration: 0.38, delay, ease: SMOOTH_EASE }}
      style={{ originX: 0 }}
      className={`w-full ${className}`}
    />
  );
}

interface InteractiveVerdictBoxProps {
  mode?: ReceiptRenderMode;
  verdictRevealed?: boolean;
  onRevealVerdict?: () => void;
  label: string;
  verdict: string;
  theme?: 'light' | 'dark' | 'editorial';
  className?: string;
}

/**
 * Interactive verdict reveal:
 * - In static PNG capture mode, ALWAYS shows the final revealed verdict cleanly.
 * - In live animated mode, if not yet revealed, shows an inviting "REVEAL VERDICT" button;
 *   clicking reveals the verdict with a celebratory spring animation.
 */
export function InteractiveVerdictBox({
  mode = 'animated',
  verdictRevealed = true,
  onRevealVerdict,
  label,
  verdict,
  theme = 'light',
  className = '',
}: InteractiveVerdictBoxProps) {
  const { isAnimated, isStatic } = useReceiptMotion(mode);
  const showFinalVerdict = isStatic || verdictRevealed || !onRevealVerdict;

  const isDark = theme === 'dark';

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {!showFinalVerdict ? (
          <motion.div
            key="sealed"
            initial={isAnimated ? { opacity: 0, scale: 0.96 } : false}
            animate={{ opacity: 1, scale: 1 }}
            exit={isAnimated ? { opacity: 0, scale: 0.92 } : undefined}
            transition={{ duration: 0.22, ease: SMOOTH_EASE }}
            className="text-center"
          >
            <p
              className={`font-mono text-[10px] font-bold tracking-[0.16em] uppercase mb-2 ${
                isDark ? 'text-[#FFE45C]' : 'text-[#FF6B35]'
              }`}
            >
              {label}
            </p>
            <motion.button
              type="button"
              onClick={onRevealVerdict}
              whileHover={isAnimated ? { scale: 1.03, y: -2 } : undefined}
              whileTap={isAnimated ? { scale: 0.97 } : undefined}
              className="w-full py-3 px-4 rounded-xl bg-[#FFE45C] text-[#181818] border-2 border-[#181818] shadow-[4px_4px_0px_#181818] font-meme text-xs sm:text-sm tracking-wide uppercase cursor-pointer hover:bg-[#FF8FAB] transition-colors"
            >
              REVEAL VERDICT ★
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="revealed"
            initial={isAnimated ? { opacity: 0, scale: 0.88, y: 8 } : false}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.36, ease: SMOOTH_EASE }}
            className="space-y-1"
          >
            <p
              className={`font-mono text-[10px] font-bold tracking-[0.16em] uppercase ${
                isDark ? 'text-[#FFE45C]' : 'text-[#FF6B35]'
              }`}
            >
              {label}
            </p>
            <p
              className={`${
                theme === 'editorial'
                  ? 'font-editorial italic text-base sm:text-lg font-bold'
                  : 'font-display text-sm sm:text-base font-bold'
              } leading-snug ${isDark ? 'text-white' : 'text-[#181818]'}`}
            >
              &ldquo;{verdict}&rdquo;
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
