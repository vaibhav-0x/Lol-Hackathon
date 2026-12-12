import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

const LOADING_MESSAGES = [
  'Checking brand vibes...',
  'Finding the real tea...',
  'Preparing your receipt...',
  'Printing the truth...',
];

const PRINT_LINES = [
  { label: 'PERSONALITY', width: 'w-4/5', accent: 'bg-[#FFE45C]' },
  { label: 'BRAND CLAIM', width: 'w-full', accent: 'bg-[#8BD3F5]' },
  { label: 'GREEN FLAG', width: 'w-5/6', accent: 'bg-[#68B984]' },
  { label: 'REAL TEA', width: 'w-3/4', accent: 'bg-[#FF8FAB]' },
  { label: 'VERDICT', width: 'w-2/3', accent: 'bg-[#C8B6FF]' },
];

interface PrinterAnimationProps {
  brandQuery: string;
  isReplay?: boolean;
}

export function PrinterAnimation({ brandQuery, isReplay = false }: PrinterAnimationProps) {
  const prefersReducedMotion = useReducedMotion();
  const [msgIndex, setMsgIndex] = useState(0);
  const [printedCount, setPrintedCount] = useState(1);

  useEffect(() => {
    setMsgIndex(0);
    setPrintedCount(1);
    const msgInterval = window.setInterval(
      () => {
        setMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
      },
      isReplay ? 320 : 950
    );

    const lineInterval = window.setInterval(
      () => {
        setPrintedCount((prev) => (prev >= PRINT_LINES.length ? 1 : prev + 1));
      },
      isReplay ? 180 : 380
    );

    return () => {
      window.clearInterval(msgInterval);
      window.clearInterval(lineInterval);
    };
  }, [brandQuery, isReplay]);

  const slideProgress = prefersReducedMotion
    ? 0
    : -120 + Math.round((printedCount / PRINT_LINES.length) * 120);

  return (
    <div
      className="flex flex-col items-center justify-center py-8 px-4"
      role="status"
      aria-live="polite"
    >
      {/* Comic Speech Bubble with Rotating Short Status Messages */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="mb-5 relative bg-[#FFE45C] border-[2.5px] border-[#181818] shadow-[4px_4px_0px_#181818] rounded-2xl px-5 py-3 max-w-md w-full text-center"
      >
        <div className="min-h-[26px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={msgIndex}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="font-sticker text-base sm:text-lg font-bold text-[#181818]"
            >
              {LOADING_MESSAGES[msgIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
        {/* Speech bubble tail */}
        <span
          aria-hidden="true"
          className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#FFE45C] border-r-[2.5px] border-b-[2.5px] border-[#181818] rotate-45"
        />
      </motion.div>

      {/* Cartoon Thermal Printer Starting Up */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[340px] relative"
      >
        {/* Top Paper Feed Roll */}
        <div
          aria-hidden="true"
          className="mx-12 h-4 bg-white border-t-[2.5px] border-x-[2.5px] border-[#181818] rounded-t-xl relative z-0"
        />

        {/* Printer Chassis with Subtle Mechanical Print Pulse */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, -1.5, 0],
                  rotate: [-0.45, 0.45, -0.45],
                }
          }
          transition={{ duration: 0.42, repeat: Infinity, ease: 'easeInOut' }}
          className="bg-[#FF6B35] border-[3px] border-[#181818] shadow-[6px_6px_0px_#181818] rounded-3xl px-5 pt-4 pb-4 relative z-10"
        >
          {/* Cartoon Printer Header & Eyes */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="font-meme text-[11px] tracking-wide text-[#181818] bg-[#FFE45C] border-2 border-[#181818] px-2.5 py-0.5 rounded-md">
              BRANDLOL
            </span>

            {/* Cartoon Eyes */}
            <div className="flex items-center gap-2.5" aria-hidden="true">
              <span className="w-4 h-4 rounded-full bg-white border-2 border-[#181818] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#181818]" />
              </span>
              <span className="w-4 h-4 rounded-full bg-white border-2 border-[#181818] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#181818]" />
              </span>
            </div>

            {/* Blinking Printing Light */}
            <div className="flex items-center gap-1.5 bg-[#181818] text-white px-2.5 py-1 rounded-md">
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full bg-[#68B984] border border-white/60 bl-anim-led"
              />
              <span className="font-mono text-[9.5px] font-bold tracking-[0.08em] text-[#FFE45C]">
                PRINT
              </span>
            </div>
          </div>

          {/* Paper Output Slot */}
          <div className="h-3.5 bg-[#181818] rounded-full relative overflow-hidden">
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                animate={{ x: ['-20%', '120%'] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                className="h-full w-1/3 bg-[#FFE45C]/30 rounded-full"
              />
            )}
          </div>
        </motion.div>

        {/* Receipt Paper Gradually Sliding Out Line-by-Line */}
        <div className="overflow-hidden mx-6 -mt-2 relative z-0 pb-2">
          <motion.div
            animate={{ y: slideProgress }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#FFFCF5] border-x-[2.5px] border-b-[2.5px] border-[#181818] shadow-[5px_5px_0px_#181818] px-5 pt-6 pb-5 font-mono"
          >
            <div className="text-center pb-2.5 border-b-2 border-dashed border-[#181818]/25">
              <p className="text-[10px] font-bold tracking-[0.18em] text-[#FF6B35]">
                BRANDLOL BY JAMMIE
              </p>
              <p className="text-sm font-bold text-[#181818] mt-0.5 truncate uppercase">
                {brandQuery}
              </p>
            </div>

            {/* Line-by-line printing rows */}
            <div className="py-3 space-y-2.5">
              {PRINT_LINES.map((line, index) => {
                const isPrinted = index < printedCount;
                return (
                  <motion.div
                    key={line.label}
                    initial={false}
                    animate={{
                      opacity: isPrinted ? 1 : 0.16,
                      x: isPrinted ? 0 : -6,
                      scaleX: isPrinted ? 1 : 0.86,
                    }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    style={{ originX: 0 }}
                    className="space-y-1"
                  >
                    <div className="flex items-center justify-between text-[9px] font-bold tracking-[0.12em] text-[#181818]/70">
                      <span>
                        0{index + 1}. {line.label}
                      </span>
                      <span>{isPrinted ? 'OK' : '...'}</span>
                    </div>
                    <div
                      className={`h-2.5 ${line.accent} border border-[#181818] rounded-sm ${line.width}`}
                    />
                  </motion.div>
                );
              })}
            </div>

            <p className="text-[9.5px] font-bold text-center text-[#181818]/70 pt-2 border-t border-dashed border-[#181818]/20 tracking-[0.12em]">
              PRINTING THE TRUTH...
            </p>
          </motion.div>
        </div>
      </motion.div>

      <p className="text-xs font-medium text-[#181818]/70 mt-4 text-center">
        Preparing receipt for <strong className="text-[#181818] font-bold">{brandQuery}</strong>
      </p>
    </div>
  );
}

const CONFETTI_PARTICLES = [
  { id: 1, x: -135, y: -52, rotate: -38, color: '#FFE45C', shape: 'rect' },
  { id: 2, x: -96, y: -78, rotate: 28, color: '#FF6B35', shape: 'dot' },
  { id: 3, x: -55, y: -92, rotate: -18, color: '#FF8FAB', shape: 'rect' },
  { id: 4, x: -16, y: -82, rotate: 45, color: '#8BD3F5', shape: 'star' },
  { id: 5, x: 24, y: -90, rotate: -26, color: '#68B984', shape: 'rect' },
  { id: 6, x: 68, y: -76, rotate: 34, color: '#C8B6FF', shape: 'dot' },
  { id: 7, x: 108, y: -64, rotate: -42, color: '#FFE45C', shape: 'star' },
  { id: 8, x: 142, y: -44, rotate: 24, color: '#FF6B35', shape: 'rect' },
  { id: 9, x: -118, y: -12, rotate: 16, color: '#68B984', shape: 'dot' },
  { id: 10, x: 120, y: -14, rotate: -22, color: '#FF8FAB', shape: 'rect' },
];

interface PrintConfettiBurstProps {
  burstKey: number;
}

/**
 * Playful lightweight paper-particle burst triggered right as a receipt finishes printing.
 * Automatically disabled when prefers-reduced-motion is enabled.
 */
export function PrintConfettiBurst({ burstKey }: PrintConfettiBurstProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (burstKey <= 0 || prefersReducedMotion) return;
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 950);
    return () => window.clearTimeout(timer);
  }, [burstKey, prefersReducedMotion]);

  if (!visible || prefersReducedMotion) return null;

  return (
    <div
      key={burstKey}
      aria-hidden="true"
      className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 z-30 w-0 h-0 overflow-visible"
    >
      {CONFETTI_PARTICLES.map((p, idx) => (
        <motion.span
          key={p.id}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0.4, rotate: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: [0, p.x * 0.72, p.x],
            y: [0, p.y, p.y + 32],
            scale: [0.4, 1.12, 0.85],
            rotate: [0, p.rotate, p.rotate * 1.5],
          }}
          transition={{
            duration: 0.82,
            delay: idx * 0.018,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute block"
        >
          {p.shape === 'star' ? (
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill={p.color}>
              <path
                d="M8 1L9.8 6L15 8L9.8 10L8 15L6.2 10L1 8L6.2 6L8 1Z"
                stroke="#181818"
                strokeWidth="1.2"
              />
            </svg>
          ) : p.shape === 'dot' ? (
            <span
              className="block w-2.5 h-2.5 rounded-full border border-[#181818]"
              style={{ backgroundColor: p.color }}
            />
          ) : (
            <span
              className="block w-3 h-2 rounded-[2px] border border-[#181818]"
              style={{ backgroundColor: p.color }}
            />
          )}
        </motion.span>
      ))}
    </div>
  );
}
