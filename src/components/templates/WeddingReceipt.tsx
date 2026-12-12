import { WeddingRingsFlowersSvg } from './CartoonIllustrations';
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

export function WeddingReceipt({
  receipt,
  mode = 'animated',
  verdictRevealed = true,
  onRevealVerdict,
}: TemplateSharedProps) {
  const { isAnimated } = useReceiptMotion(mode);
  const primaryIssue = receipt.red_flags[0];
  const relationshipNote = primaryIssue
    ? `Needs clarity: ${primaryIssue.title}`
    : receipt.analysis_type === 'INSUFFICIENT EVIDENCE'
      ? 'Still getting to know each other — share more brand details below.'
      : 'Strong chemistry! No major red flags found.';

  return (
    <PaperUnfoldShell templateId="wedding" mode={mode} className="w-full max-w-[440px]">
      <article
        aria-label={`Wedding invitation receipt for ${receipt.brand_name}`}
        className="w-full bg-[#FFF7F3] border-[2.5px] border-[#181818] rounded-2xl p-3 receipt-shadow text-[#181818] relative overflow-hidden"
      >
        {/* Subtle Ambient Falling Confetti Dots (decorative loop, frozen in static capture) */}
        {isAnimated && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-28 overflow-hidden z-10">
            <span className="absolute left-[14%] top-2 w-2 h-2 rounded-full bg-[#FF8FAB] bl-anim-confetti-1" />
            <span className="absolute left-[32%] top-1 w-2 h-2 rotate-12 bg-[#FFE45C] border border-[#181818]/40 bl-anim-confetti-2" />
            <span className="absolute right-[28%] top-2 w-2 h-2 rounded-full bg-[#68B984] bl-anim-confetti-3" />
            <span className="absolute right-[12%] top-1 w-2 h-2 -rotate-12 bg-[#FF6B35] bl-anim-confetti-2" />
          </div>
        )}

        {/* Ornate Inner Invitation Frame */}
        <div className="border-2 border-[#E5C9BE] rounded-xl px-5 sm:px-6 py-5 bg-[#FFFCF9] relative">
          {/* Floating Corner Sparkles */}
          <span
            aria-hidden="true"
            className={`absolute top-2.5 left-3 font-editorial text-lg text-[#FF6B35] ${
              isAnimated ? 'bl-anim-ring-sparkle' : ''
            }`}
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className={`absolute top-2.5 right-3 font-editorial text-lg text-[#FF8FAB] ${
              isAnimated ? 'bl-anim-ring-sparkle' : ''
            }`}
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className={`absolute bottom-2.5 left-3 font-editorial text-lg text-[#FF8FAB] ${
              isAnimated ? 'bl-anim-float-gentle' : ''
            }`}
          >
            ♥
          </span>
          <span
            aria-hidden="true"
            className={`absolute bottom-2.5 right-3 font-editorial text-lg text-[#FF6B35] ${
              isAnimated ? 'bl-anim-float-gentle' : ''
            }`}
          >
            ♥
          </span>

          {receipt.is_demo && (
            <p className="text-center font-mono text-[9.5px] font-bold tracking-[0.14em] text-[#B85D6E] uppercase mb-2">
              ILLUSTRATIVE DEMO — NOT A REAL BRAND ANALYSIS
            </p>
          )}

          <header className="text-center space-y-2 pb-4">
            <div className="flex justify-center">
              <InteractiveCartoon mode={mode} burstLabel="I DO!">
                <WeddingRingsFlowersSvg className="w-32 h-20" animated={isAnimated} />
              </InteractiveCartoon>
            </div>

            <div className="flex justify-center">
              <InteractiveSticker
                mode={mode}
                delay={0.22}
                rotate={-2}
                className="bg-[#FF8FAB] border-2 border-[#181818] px-2.5 py-0.5 rounded-md font-mono text-[10px] font-bold tracking-[0.12em] text-[#181818] uppercase shadow-[2px_2px_0px_#181818]"
              >
                SAVE THE CAMPAIGN · {receipt.generated_date}
              </InteractiveSticker>
            </div>

            <AnimatedHeadline mode={mode} delay={0.16}>
              <h3 className="font-editorial text-xl sm:text-2xl font-bold leading-snug text-[#181818] text-balance">
                The Wedding of Brand &amp; Audience
              </h3>
              <p className="font-editorial italic text-lg text-[#FF6B35] font-bold mt-0.5">
                {receipt.brand_name} ♥ Future Fans
              </p>
            </AnimatedHeadline>
          </header>

          <AnimatedDottedLine mode={mode} delay={0.22} className="border-b border-dashed border-[#E5C9BE]" />

          <div className="py-4 space-y-3 text-[13px]">
            <SpeechBubbleReveal
              mode={mode}
              index={0}
              className="bg-[#FFF6F2] rounded-xl px-3.5 py-2.5 border-2 border-[#181818] shadow-[3px_3px_0px_#181818]"
            >
              <p className="font-sticker text-[10.5px] font-bold tracking-[0.06em] text-[#B85D6E] uppercase">
                THE BRIDE · BRAND ENERGY
              </p>
              <p className="text-[#181818] mt-0.5 leading-snug">{receipt.brand_personality}</p>
            </SpeechBubbleReveal>

            <SpeechBubbleReveal
              mode={mode}
              index={1}
              className="bg-[#68B984]/20 rounded-xl px-3.5 py-2.5 border-2 border-[#181818]"
            >
              <p className="font-sticker text-[10.5px] font-bold tracking-[0.06em] text-[#25603B] uppercase">
                VOWS THAT WORK · GREEN FLAG ✓
              </p>
              <p className="text-[#181818] mt-0.5 leading-snug">{receipt.green_flag}</p>
            </SpeechBubbleReveal>

            <SpeechBubbleReveal
              mode={mode}
              index={2}
              className="bg-[#FF8FAB]/20 rounded-xl px-3.5 py-2.5 border-2 border-[#181818]"
            >
              <p className="font-sticker text-[10.5px] font-bold tracking-[0.06em] text-[#B83227] uppercase">
                RELATIONSHIP STATUS
              </p>
              <p className="text-[#181818] mt-0.5 font-semibold leading-snug">{relationshipNote}</p>
            </SpeechBubbleReveal>

            <SpeechBubbleReveal
              mode={mode}
              index={3}
              className="bg-[#FFE45C]/45 rounded-xl px-3.5 py-2.5 border-2 border-[#181818]"
            >
              <p className="font-sticker text-[10.5px] font-bold tracking-[0.06em] text-[#181818] uppercase">
                WEDDING GIFT · BETTER ADS
              </p>
              <p className="text-[#181818] mt-0.5 leading-snug">{receipt.advertising_opportunity}</p>
            </SpeechBubbleReveal>
          </div>

          <AnimatedDottedLine mode={mode} delay={0.38} className="border-b border-dashed border-[#E5C9BE]" />

          <div className="py-4 text-center">
            <InteractiveVerdictBox
              mode={mode}
              verdictRevealed={verdictRevealed}
              onRevealVerdict={onRevealVerdict}
              label="COMPATIBILITY VERDICT"
              verdict={receipt.final_verdict}
              theme="editorial"
            />
          </div>

          <footer className="pt-3 border-t border-[#ECD6CE] text-center space-y-0.5">
            <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#FF6B35] uppercase">
              MADE WITH JAMMIE
            </p>
            <p className="font-mono text-[9.5px] text-[#77695E] uppercase">
              RSVP FOR BETTER ADS · PLAYFUL BRAND CHECKUP
            </p>
          </footer>
        </div>
      </article>
    </PaperUnfoldShell>
  );
}
