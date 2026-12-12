import { motion } from 'motion/react';
import { NewspaperPressSvg } from './CartoonIllustrations';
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

export function NewspaperReceipt({
  receipt,
  mode = 'animated',
  verdictRevealed = true,
  onRevealVerdict,
}: TemplateSharedProps) {
  const { isAnimated } = useReceiptMotion(mode);
  const primaryIssue = receipt.red_flags[0];
  const breakingStory = primaryIssue
    ? `${primaryIssue.title} ${primaryIssue.observation}`
    : receipt.analysis_type === 'INSUFFICIENT EVIDENCE'
      ? 'Reporters await more brand details before printing a full front-page audit.'
      : 'No major marketing red flags found — focus turns to bolder ad creative!';

  return (
    <PaperUnfoldShell templateId="newspaper" mode={mode} className="w-full max-w-[440px]">
      <article
        aria-label={`Retro newspaper receipt for ${receipt.brand_name}`}
        className="w-full bg-[#F7F2E6] border-[2.5px] border-[#181818] rounded-xl p-5 sm:p-6 receipt-shadow text-[#181818] relative"
      >
        {receipt.is_demo && (
          <p className="font-mono text-[9.5px] font-bold tracking-[0.14em] text-[#FF6B35] uppercase text-center pb-2 mb-2 border-b border-[#181818]">
            ILLUSTRATIVE DEMO — NOT A REAL BRAND ANALYSIS
          </p>
        )}

        {/* Broadsheet Masthead */}
        <header className="text-center pb-3 border-b-4 border-double border-[#181818]">
          <div className="flex items-center justify-between font-mono text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#554E45] pb-1.5 border-b border-[#181818]/30 mb-2">
            <span>NO. {receipt.receipt_number || '01'}</span>
            <span>{receipt.generated_date}</span>
            <span>EXTRA!</span>
          </div>

          <AnimatedHeadline mode={mode} delay={0.14}>
            <h3 className="font-editorial text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#181818] leading-none">
              THE DAILY BRANDLOL
            </h3>
            <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#FF6B35] uppercase mt-1.5">
              FRONT PAGE: {receipt.brand_name}
            </p>
          </AnimatedHeadline>
        </header>

        {/* Main Sliding Front-Page Headline + Pop-Up Cartoon Reporter */}
        <div className="py-3.5 border-b-2 border-[#181818] flex items-center justify-between gap-3">
          {isAnimated ? (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.42, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-1.5"
            >
              <InteractiveSticker
                mode={mode}
                delay={0.28}
                rotate={-3}
                className={`bg-[#FFE45C] border-2 border-[#181818] shadow-[2px_2px_0px_#181818] text-[#181818] font-meme text-[9.5px] tracking-[0.1em] px-2 py-0.5 uppercase ${
                  isAnimated ? 'bl-anim-comic-pulse' : ''
                }`}
              >
                EXTRA! SCOOP!
              </InteractiveSticker>
              <p className="font-editorial text-base sm:text-lg font-extrabold leading-snug text-[#181818]">
                {receipt.brand_personality}
              </p>
            </motion.div>
          ) : (
            <div className="space-y-1.5">
              <span className="inline-block bg-[#FFE45C] border-2 border-[#181818] shadow-[2px_2px_0px_#181818] text-[#181818] font-meme text-[9.5px] tracking-[0.1em] px-2 py-0.5 uppercase -rotate-2">
                EXTRA! SCOOP!
              </span>
              <p className="font-editorial text-base sm:text-lg font-extrabold leading-snug text-[#181818]">
                {receipt.brand_personality}
              </p>
            </div>
          )}

          {/* Cartoon Reporter Popping Up */}
          <InteractiveCartoon mode={mode} burstLabel="SCOOP!" className="shrink-0">
            <NewspaperPressSvg className="w-24 h-16" animated={isAnimated} />
          </InteractiveCartoon>
        </div>

        {/* Two-Column Broadsheet Comic Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4 text-[12px] leading-snug">
          <SpeechBubbleReveal
            mode={mode}
            index={0}
            className="bg-white border-2 border-[#181818] rounded-xl p-3 shadow-[3px_3px_0px_#181818]"
          >
            <p className="font-sticker text-[10px] font-bold tracking-[0.08em] text-[#B83227] uppercase mb-1">
              BREAKING TEA !
            </p>
            <p className="text-[#181818]">{breakingStory}</p>
          </SpeechBubbleReveal>

          <SpeechBubbleReveal
            mode={mode}
            index={1}
            className="bg-[#68B984]/20 border-2 border-[#181818] rounded-xl p-3 shadow-[3px_3px_0px_#181818]"
          >
            <p className="font-sticker text-[10px] font-bold tracking-[0.08em] text-[#25603B] uppercase mb-1">
              GOOD NEWS ✓
            </p>
            <p className="text-[#181818]">{receipt.green_flag}</p>
          </SpeechBubbleReveal>
        </div>

        <AnimatedDottedLine mode={mode} delay={0.34} className="border-b-2 border-dashed border-[#181818]/40" />

        {/* Final Column Interactive Verdict */}
        <div className="py-4 text-center">
          <InteractiveVerdictBox
            mode={mode}
            verdictRevealed={verdictRevealed}
            onRevealVerdict={onRevealVerdict}
            label="FINAL COLUMN · FRONT-PAGE VERDICT"
            verdict={receipt.final_verdict}
            theme="editorial"
          />
        </div>

        <footer className="pt-3 border-t-2 border-[#181818] flex items-center justify-between font-mono text-[10px] text-[#554E45]">
          <span>PRINT EDITION · NOT AN AUDIT</span>
          <span className="font-bold text-[#FF6B35] tracking-[0.14em]">MADE WITH JAMMIE</span>
        </footer>
      </article>
    </PaperUnfoldShell>
  );
}
