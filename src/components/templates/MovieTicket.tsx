import { MoviePopcornReelSvg } from './CartoonIllustrations';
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

const MARQUEE_BULBS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

export function MovieTicket({
  receipt,
  mode = 'animated',
  verdictRevealed = true,
  onRevealVerdict,
}: TemplateSharedProps) {
  const { isAnimated } = useReceiptMotion(mode);
  const primaryIssue = receipt.red_flags[0];
  const plotTwistText = primaryIssue
    ? `${primaryIssue.title} ${primaryIssue.observation}`
    : receipt.opportunities[0] || receipt.advertising_opportunity;

  return (
    <PaperUnfoldShell templateId="movie" mode={mode} className="w-full max-w-[440px]">
      <article
        aria-label={`Cinema movie ticket receipt for ${receipt.brand_name}`}
        className="w-full bg-[#1F1815] text-[#FFF9EF] rounded-2xl overflow-hidden receipt-shadow border-[2.5px] border-[#181818] relative"
      >
        {/* Flickering Cinema Marquee Top Banner with Moving Spotlight */}
        <header className="bg-[#C65A48] px-5 sm:px-6 pt-3 pb-4 border-b-2 border-dashed border-[#181818]/60 relative overflow-hidden">
          {/* Gentle Moving Cinema Spotlight Beam */}
          {isAnimated && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#FFE45C]/45 to-transparent bl-anim-spotlight"
            />
          )}

          {/* Flickering Cinema Marquee Lights */}
          <div className="flex items-center justify-between mb-3 relative z-10" aria-hidden="true">
            {MARQUEE_BULBS.map((bulb) => {
              const bulbClass = !isAnimated
                ? ''
                : bulb % 3 === 0
                  ? 'bl-anim-cinema-bulb-1'
                  : bulb % 3 === 1
                    ? 'bl-anim-cinema-bulb-2'
                    : 'bl-anim-cinema-bulb-3';
              return (
                <span
                  key={bulb}
                  className={`w-2.5 h-2.5 rounded-full bg-[#FFE45C] border border-[#181818] ${bulbClass}`}
                />
              );
            })}
          </div>

          {receipt.is_demo && (
            <p className="font-mono text-[9.5px] font-bold tracking-[0.14em] text-[#FFF9EF] uppercase text-center mb-2 relative z-10">
              ILLUSTRATIVE DEMO — NOT A REAL BRAND ANALYSIS
            </p>
          )}

          <div className="flex items-center justify-between gap-3 relative z-10">
            <AnimatedHeadline mode={mode} delay={0.14}>
              <InteractiveSticker
                mode={mode}
                delay={0.2}
                rotate={-2}
                className="bg-[#FFE45C] text-[#181818] border-2 border-[#181818] px-2 py-0.5 rounded-md font-mono text-[9.5px] font-bold tracking-[0.14em] uppercase"
              >
                NOW SHOWING
              </InteractiveSticker>
              <h3 className="font-meme text-2xl sm:text-[25px] tracking-tight text-white leading-tight mt-1.5 uppercase">
                {receipt.brand_name}
              </h3>
              <p className="font-mono text-[10px] font-bold text-[#FFE1D2] uppercase mt-0.5">
                JAMMIE PICTURES PREMIERE
              </p>
            </AnimatedHeadline>

            <InteractiveCartoon mode={mode} burstLabel="ACTION!" className="shrink-0">
              <MoviePopcornReelSvg className="w-24 h-16" animated={isAnimated} />
            </InteractiveCartoon>
          </div>
        </header>

        {/* Main Screening Body */}
        <div className="px-5 sm:px-6 py-4 space-y-3.5">
          {/* Ticket Metadata Strip */}
          <div className="grid grid-cols-3 gap-2 bg-[#2F2521] border border-[#FFE45C]/30 rounded-xl p-2 text-center font-mono">
            <div>
              <p className="text-[9px] text-[#E9DCCB]/75 uppercase">SCREEN</p>
              <p className="text-xs font-bold text-[#FFE45C] tabular-nums">01</p>
            </div>
            <div className="border-x border-[#FFE45C]/20">
              <p className="text-[9px] text-[#E9DCCB]/75 uppercase">SEAT</p>
              <p className="text-xs font-bold text-white tabular-nums">A · 12</p>
            </div>
            <div>
              <p className="text-[9px] text-[#E9DCCB]/75 uppercase">TICKET</p>
              <p className="text-xs font-bold text-[#FF6B35] tabular-nums">
                {receipt.receipt_number || 'JM-01'}
              </p>
            </div>
          </div>

          <div className="space-y-2.5 text-[13px]">
            <SpeechBubbleReveal
              mode={mode}
              index={0}
              className="bg-[#2C231F] border border-[#FFE45C]/30 rounded-xl px-3.5 py-2.5"
            >
              <p className="font-sticker text-[10.5px] font-bold tracking-[0.08em] text-[#FFE45C] uppercase">
                GENRE · MAIN CHARACTER ENERGY
              </p>
              <p className="text-[#FFF9EF] mt-0.5 leading-snug">{receipt.brand_personality}</p>
            </SpeechBubbleReveal>

            <SpeechBubbleReveal
              mode={mode}
              index={1}
              className="bg-[#2C231F] border border-[#68B984]/40 rounded-xl px-3.5 py-2.5"
            >
              <p className="font-sticker text-[10.5px] font-bold tracking-[0.08em] text-[#68B984] uppercase">
                STANDING OVATION · GREEN FLAG ✓
              </p>
              <p className="text-[#FFF9EF] mt-0.5 leading-snug">{receipt.green_flag}</p>
            </SpeechBubbleReveal>

            <SpeechBubbleReveal
              mode={mode}
              index={2}
              className="bg-[#342621] border-2 border-[#FF6B35] rounded-xl px-3.5 py-2.5"
            >
              <p className="font-sticker text-[10.5px] font-bold tracking-[0.08em] text-[#FF8FAB] uppercase">
                PLOT TWIST · REAL OPPORTUNITY
              </p>
              <p className="text-[#FFF9EF] mt-0.5 leading-snug">{plotTwistText}</p>
            </SpeechBubbleReveal>
          </div>
        </div>

        {/* Perforated Tear-Off Stub with Interactive Verdict */}
        <div className="relative px-5 sm:px-6 pt-3 pb-4 bg-[#15100E]">
          <AnimatedDottedLine
            mode={mode}
            delay={0.38}
            className="border-t-2 border-dashed border-[#FFE45C]/50 mb-3.5"
          />
          <span
            aria-hidden="true"
            className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-[#FFF9EF] border-r-2 border-[#181818]"
          />
          <span
            aria-hidden="true"
            className="absolute -right-3 top-0 w-6 h-6 rounded-full bg-[#FFF9EF] border-l-2 border-[#181818]"
          />

          <div className="text-center space-y-2.5">
            <InteractiveVerdictBox
              mode={mode}
              verdictRevealed={verdictRevealed}
              onRevealVerdict={onRevealVerdict}
              label="CRITICS' FINAL VERDICT"
              verdict={receipt.final_verdict}
              theme="dark"
            />
            <div className="pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-[#E9DCCB]/75">
              <span>ADMIT ONE · {receipt.generated_date}</span>
              <span className="font-bold text-[#FF6B35] tracking-[0.14em]">MADE WITH JAMMIE</span>
            </div>
          </div>
        </div>
      </article>
    </PaperUnfoldShell>
  );
}
