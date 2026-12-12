import { CafeCoffeeCroissantSvg } from './CartoonIllustrations';
import {
  AnimatedDottedLine,
  AnimatedHeadline,
  InteractiveCartoon,
  InteractiveSticker,
  InteractiveVerdictBox,
  PaperUnfoldShell,
  SpeechBubbleReveal,
  useReceiptMotion,
  type TemplateSharedProps,
} from './ReceiptMotionPrimitives';

function SawtoothEdge({ position }: { position: 'top' | 'bottom' }) {
  const teethCount = 26;
  const toothW = 16;
  const width = teethCount * toothW;
  const height = 10;

  const points: string[] = [];
  if (position === 'top') {
    points.push(`0,${height}`);
    for (let i = 0; i < teethCount; i++) {
      const startX = i * toothW;
      points.push(`${startX + toothW / 2},0`);
      points.push(`${startX + toothW},${height}`);
    }
    points.push(`${width},${height}`);
  } else {
    points.push(`0,0`);
    for (let i = 0; i < teethCount; i++) {
      const startX = i * toothW;
      points.push(`${startX + toothW / 2},${height}`);
      points.push(`${startX + toothW},0`);
    }
    points.push(`${width},0`);
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="block w-full h-[10px]"
      aria-hidden="true"
    >
      <polygon points={points.join(' ')} fill="#FFFCF5" />
    </svg>
  );
}

function ThermalBarcode({ seed }: { seed: string }) {
  const bars = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2];
  const offset = seed.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % 7;

  return (
    <div className="flex flex-col items-center gap-1.5" aria-hidden="true">
      <div className="flex items-stretch justify-center gap-[2px] h-7 w-full max-w-[205px]">
        {bars.map((_, idx) => {
          const widthPx = bars[(idx + offset) % bars.length];
          return <span key={idx} className="bg-[#181818]/85 rounded-[0.5px]" style={{ width: `${widthPx}px` }} />;
        })}
      </div>
      <span className="font-mono text-[10px] tracking-[0.22em] text-[#77695E] tabular-nums">{seed}</span>
    </div>
  );
}

export function CafeReceipt({
  receipt,
  mode = 'animated',
  verdictRevealed = true,
  onRevealVerdict,
}: TemplateSharedProps) {
  const { isAnimated } = useReceiptMotion(mode);
  const primaryIssue = receipt.red_flags[0];
  const isInsufficient = receipt.analysis_type === 'INSUFFICIENT EVIDENCE';
  const isVerified = receipt.analysis_type === 'VERIFIED INSIGHTS';

  return (
    <PaperUnfoldShell templateId="cafe" mode={mode} className="w-full max-w-[436px]">
      <article
        aria-label={`Café bill receipt for ${receipt.brand_name}`}
        className="w-full receipt-shadow"
      >
        <SawtoothEdge position="top" />

        <div className="receipt-paper-texture px-5 sm:px-7 py-6 text-[#181818] font-mono border-x-2 border-[#181818]">
          {receipt.is_demo && (
            <div className="mb-3 pb-2 border-b border-dashed border-[#D9CCBA] text-center">
              <p className="text-[10px] font-bold tracking-[0.14em] text-[#FF6B35] uppercase">
                ILLUSTRATIVE DEMO — NOT A REAL BRAND ANALYSIS
              </p>
            </div>
          )}

          {/* Header with Animated Steaming Coffee Cup & Stickers */}
          <header className="text-center pb-4 relative">
            <div className="flex items-center justify-between mb-2">
              <InteractiveSticker
                mode={mode}
                delay={0.22}
                rotate={-4}
                className="bg-[#FFE45C] border-2 border-[#181818] px-2 py-0.5 rounded-md text-[10px] font-bold shadow-[2px_2px_0px_#181818]"
              >
                HOT TEA
              </InteractiveSticker>
              <InteractiveSticker
                mode={mode}
                delay={0.3}
                rotate={4}
                className={`${
                  isVerified ? 'bg-[#68B984]' : 'bg-[#8BD3F5]'
                } border-2 border-[#181818] px-2 py-0.5 rounded-md text-[10px] font-bold shadow-[2px_2px_0px_#181818]`}
              >
                {receipt.analysis_type}
              </InteractiveSticker>
            </div>

            <div className="flex justify-center my-1">
              <InteractiveCartoon mode={mode} burstLabel="SIP!">
                <CafeCoffeeCroissantSvg className="w-28 h-20" animated={isAnimated} />
              </InteractiveCartoon>
            </div>

            <AnimatedHeadline mode={mode} delay={0.16}>
              <p className="text-[10px] font-bold tracking-[0.24em] text-[#FF6B35] uppercase">
                BRANDLOL CAFÉ · ORDER #{receipt.receipt_number || 'JM-2026'}
              </p>
              <h3 className="font-meme text-2xl sm:text-[26px] tracking-tight text-[#181818] mt-1 leading-tight uppercase break-words">
                {receipt.brand_name}
              </h3>
              <p className="text-[10px] tracking-[0.14em] text-[#77695E] mt-1 uppercase tabular-nums">
                {receipt.generated_date} · CONFIDENCE: {receipt.confidence}
              </p>
            </AnimatedHeadline>
          </header>

          <AnimatedDottedLine mode={mode} delay={0.2} />

          {/* Sequential Comic Speech-Bubble Blocks (Visual-First, Scannable in <5s) */}
          <div className="py-4 space-y-3 text-[12px] leading-[1.55]">
            <SpeechBubbleReveal
              mode={mode}
              index={0}
              className="relative bg-white border-2 border-[#181818] rounded-xl px-3.5 py-2.5 shadow-[3px_3px_0px_#181818]"
            >
              <p className="font-sticker text-[10.5px] font-bold text-[#FF6B35] uppercase mb-0.5">
                01 · THE VIBE
              </p>
              <p className="text-[#181818] font-medium">{receipt.brand_personality}</p>
            </SpeechBubbleReveal>

            <SpeechBubbleReveal
              mode={mode}
              index={1}
              className="bg-[#FFF9EF] border-2 border-[#181818] rounded-xl px-3.5 py-2.5 shadow-[3px_3px_0px_#181818]"
            >
              <p className="font-sticker text-[10.5px] font-bold text-[#181818]/70 uppercase mb-0.5">
                02 · WHAT THEY CLAIM
              </p>
              <p className="text-[#181818]">{receipt.brand_claim}</p>
            </SpeechBubbleReveal>

            <div className="grid grid-cols-1 gap-2.5">
              <SpeechBubbleReveal
                mode={mode}
                index={2}
                className="bg-[#68B984]/20 border-2 border-[#181818] rounded-xl px-3.5 py-2.5"
              >
                <p className="font-sticker text-[10.5px] font-bold text-[#25603B] uppercase mb-0.5">
                  GREEN FLAG ✓
                </p>
                <p className="text-[#181818]">{receipt.green_flag}</p>
              </SpeechBubbleReveal>

              <SpeechBubbleReveal
                mode={mode}
                index={3}
                className={`${
                  primaryIssue ? 'bg-[#FF8FAB]/25' : 'bg-[#8BD3F5]/25'
                } border-2 border-[#181818] rounded-xl px-3.5 py-2.5`}
              >
                {primaryIssue ? (
                  <>
                    <p className="font-sticker text-[10.5px] font-bold text-[#B83227] uppercase mb-0.5">
                      REAL TEA · OBSERVED ISSUE !
                    </p>
                    <p className="text-[#181818] font-bold">{primaryIssue.title}</p>
                    <p className="text-[#181818]/75 text-[11px] mt-0.5">{primaryIssue.observation}</p>
                  </>
                ) : isInsufficient ? (
                  <>
                    <p className="font-sticker text-[10.5px] font-bold text-[#FF6B35] uppercase mb-0.5">
                      EVIDENCE CHECK
                    </p>
                    <p className="text-[#181818]">
                      Not enough public clues yet. Add brand details below for a full roast.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-sticker text-[10.5px] font-bold text-[#25603B] uppercase mb-0.5">
                      CLEAN BILL ✓
                    </p>
                    <p className="text-[#181818]">No major red flags found from public clues!</p>
                  </>
                )}
              </SpeechBubbleReveal>
            </div>

            <SpeechBubbleReveal
              mode={mode}
              index={4}
              className="flex items-center justify-between gap-2 bg-[#FFE45C]/55 border-2 border-[#181818] rounded-xl px-3.5 py-2"
            >
              <span className="font-sticker text-[10px] font-bold text-[#181818] uppercase shrink-0">
                SURPRISE FEE:
              </span>
              <span className="text-[11.5px] font-bold text-[#181818] text-right">
                {receipt.unexpected_charge}
              </span>
            </SpeechBubbleReveal>
          </div>

          <AnimatedDottedLine mode={mode} delay={0.36} />

          {/* Interactive Final Verdict Reveal */}
          <div className="py-4">
            <InteractiveVerdictBox
              mode={mode}
              verdictRevealed={verdictRevealed}
              onRevealVerdict={onRevealVerdict}
              label="YOUR FINAL VERDICT"
              verdict={receipt.final_verdict}
              theme="light"
            />
          </div>

          <AnimatedDottedLine mode={mode} delay={0.42} />

          <footer className="pt-4 text-center space-y-2.5">
            <ThermalBarcode seed={`${receipt.receipt_number || 'JM-2026'} · JAMMIE`} />
            <div className="space-y-0.5">
              <p className="text-[11px] font-bold tracking-[0.14em] text-[#FF6B35]">
                MADE WITH JAMMIE
              </p>
              <p className="text-[9.5px] tracking-[0.06em] text-[#77695E]">
                NOT AN OFFICIAL BUSINESS AUDIT.
              </p>
            </div>
          </footer>
        </div>

        <SawtoothEdge position="bottom" />
      </article>
    </PaperUnfoldShell>
  );
}
