import { FortuneCrystalBallSvg } from './CartoonIllustrations';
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

export function FortuneCard({
  receipt,
  mode = 'animated',
  verdictRevealed = true,
  onRevealVerdict,
}: TemplateSharedProps) {
  const { isAnimated } = useReceiptMotion(mode);
  const primaryIssue = receipt.red_flags[0];
  const challengeText = primaryIssue
    ? `${primaryIssue.title} ${primaryIssue.observation}`
    : receipt.analysis_type === 'INSUFFICIENT EVIDENCE'
      ? 'The crystal ball needs more clues — add a few brand details below.'
      : 'Clear skies spotted! Keep sharpening your ad hooks.';

  return (
    <div style={{ perspective: '1000px' }} className="w-full max-w-[440px]">
      <PaperUnfoldShell templateId="fortune" mode={mode} className="w-full">
        <article
          aria-label={`Mystical fortune card receipt for ${receipt.brand_name}`}
          className="w-full bg-[#221836] text-[#FFF9EF] rounded-2xl p-3 receipt-shadow border-[2.5px] border-[#181818] relative overflow-hidden"
        >
          {/* Floating Magical Spark Particles */}
          {isAnimated && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <span className="absolute top-12 left-7 w-2 h-2 rounded-full bg-[#FFE45C] bl-anim-magic-1" />
              <span className="absolute top-24 right-8 w-2 h-2 rounded-full bg-[#FF8FAB] bl-anim-magic-2" />
              <span className="absolute bottom-24 left-6 w-1.5 h-1.5 rounded-full bg-[#8BD3F5] bl-anim-magic-2" />
              <span className="absolute bottom-16 right-9 w-2 h-2 rounded-full bg-[#C8B6FF] bl-anim-magic-1" />
            </div>
          )}

          {/* Inner Celestial Frame */}
          <div className="border-2 border-[#FFE45C]/55 rounded-xl px-5 sm:px-6 py-5 bg-[#2A1E42] relative">
            {/* Twinkling Celestial Corner Stars */}
            <span
              aria-hidden="true"
              className={`absolute top-2.5 left-3 text-[#FFE45C] text-sm ${
                isAnimated ? 'bl-anim-star-1' : ''
              }`}
            >
              ✧
            </span>
            <span
              aria-hidden="true"
              className={`absolute top-2.5 right-3 text-[#FFE45C] text-sm ${
                isAnimated ? 'bl-anim-star-2' : ''
              }`}
            >
              ✧
            </span>
            <span
              aria-hidden="true"
              className={`absolute bottom-2.5 left-3 text-[#8BD3F5] text-sm ${
                isAnimated ? 'bl-anim-star-2' : ''
              }`}
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className={`absolute bottom-2.5 right-3 text-[#FF8FAB] text-sm ${
                isAnimated ? 'bl-anim-star-1' : ''
              }`}
            >
              ✦
            </span>

            {receipt.is_demo && (
              <p className="font-mono text-[9.5px] font-bold tracking-[0.14em] text-[#FF6B35] uppercase text-center mb-2">
                ILLUSTRATIVE DEMO — NOT A REAL BRAND ANALYSIS
              </p>
            )}

            <header className="text-center pb-4 space-y-1.5">
              <div className="flex justify-center">
                <InteractiveCartoon mode={mode} burstLabel="MAGIC!">
                  <FortuneCrystalBallSvg className="w-28 h-20" animated={isAnimated} />
                </InteractiveCartoon>
              </div>

              <div className="flex justify-center">
                <InteractiveSticker
                  mode={mode}
                  delay={0.24}
                  rotate={-2}
                  className="bg-[#C8B6FF] text-[#181818] border-2 border-[#181818] px-2.5 py-0.5 rounded-md font-mono text-[10px] font-bold tracking-[0.14em] uppercase"
                >
                  ARCANA #{receipt.receipt_number || 'XXVI'}
                </InteractiveSticker>
              </div>

              <AnimatedHeadline mode={mode} delay={0.18}>
                <h3 className="font-editorial text-2xl sm:text-[26px] font-bold text-white leading-tight">
                  YOUR BRAND&apos;S FORTUNE
                </h3>
                <p className="font-mono text-xs font-bold tracking-[0.16em] text-[#FFE45C] uppercase mt-0.5">
                  {receipt.brand_name}
                </p>
              </AnimatedHeadline>
            </header>

            <AnimatedDottedLine mode={mode} delay={0.22} className="border-b border-dashed border-[#FFE45C]/35" />

            <div className="py-4 space-y-3 text-[13px]">
              <SpeechBubbleReveal
                mode={mode}
                index={0}
                className="bg-[#221836] border border-[#FFE45C]/40 rounded-xl px-3.5 py-2.5"
              >
                <p className="font-sticker text-[10.5px] font-bold tracking-[0.1em] text-[#FFE45C] uppercase">
                  BRAND AURA
                </p>
                <p className="text-[#FFF9EF] mt-0.5 leading-snug">{receipt.brand_personality}</p>
              </SpeechBubbleReveal>

              <SpeechBubbleReveal
                mode={mode}
                index={1}
                className="bg-[#221836] border border-[#68B984]/50 rounded-xl px-3.5 py-2.5"
              >
                <p className="font-sticker text-[10.5px] font-bold tracking-[0.1em] text-[#68B984] uppercase">
                  BRIGHT STAR · GREEN FLAG ✓
                </p>
                <p className="text-[#FFF9EF] mt-0.5 leading-snug">{receipt.green_flag}</p>
              </SpeechBubbleReveal>

              <SpeechBubbleReveal
                mode={mode}
                index={2}
                className="bg-[#221836] border border-[#FF8FAB]/50 rounded-xl px-3.5 py-2.5"
              >
                <p className="font-sticker text-[10.5px] font-bold tracking-[0.1em] text-[#FF8FAB] uppercase">
                  ONE CLOUD TO WATCH
                </p>
                <p className="text-[#FFF9EF] mt-0.5 leading-snug">{challengeText}</p>
              </SpeechBubbleReveal>
            </div>

            <AnimatedDottedLine mode={mode} delay={0.38} className="border-b border-dashed border-[#FFE45C]/35" />

            <div className="py-4 text-center">
              <InteractiveVerdictBox
                mode={mode}
                verdictRevealed={verdictRevealed}
                onRevealVerdict={onRevealVerdict}
                label="FINAL FORTUNE"
                verdict={receipt.final_verdict}
                theme="dark"
              />
            </div>

            <footer className="pt-3 border-t border-[#FFE45C]/25 text-center space-y-0.5">
              <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#FF6B35] uppercase">
                MADE WITH JAMMIE
              </p>
              <p className="font-mono text-[9px] text-[#D4C7E8] leading-snug">
                PLAYFUL COMMENTARY — NOT A FACTUAL FORECAST.
              </p>
            </footer>
          </div>
        </article>
      </PaperUnfoldShell>
    </div>
  );
}
