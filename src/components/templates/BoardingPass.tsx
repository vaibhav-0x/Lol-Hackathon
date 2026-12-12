import { AirplaneCloudsSvg } from './CartoonIllustrations';
import {
  AnimatedDottedLine,
  AnimatedHeadline,
  InteractiveCartoon,
  InteractiveSticker,
  InteractiveVerdictBox,
  PaperUnfoldShell,
  SpeechBubbleReveal,
  StampReveal,
  useReceiptMotion,
  type TemplateSharedProps,
} from './ReceiptMotionPrimitives';

export function BoardingPass({
  receipt,
  mode = 'animated',
  verdictRevealed = true,
  onRevealVerdict,
}: TemplateSharedProps) {
  const { isAnimated } = useReceiptMotion(mode);
  const primaryIssue = receipt.red_flags[0];
  const destinationNote = receipt.opportunities[0] || receipt.recommended_action;

  return (
    <PaperUnfoldShell templateId="boarding" mode={mode} className="w-full max-w-[440px]">
      <article
        aria-label={`Airline boarding pass receipt for ${receipt.brand_name}`}
        className="w-full bg-[#FFFCF5] border-[2.5px] border-[#181818] rounded-2xl overflow-hidden receipt-shadow text-[#181818]"
      >
        {/* Airline Top Strip */}
        <header className="bg-[#FF6B35] text-white px-5 sm:px-6 py-4 border-b-[2.5px] border-[#181818]">
          {receipt.is_demo && (
            <p className="font-mono text-[9.5px] font-bold tracking-[0.14em] text-white uppercase text-center mb-2">
              ILLUSTRATIVE DEMO — NOT A REAL BRAND ANALYSIS
            </p>
          )}
          <div className="flex items-center justify-between gap-3">
            <AnimatedHeadline mode={mode} delay={0.14}>
              <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#FFE45C] uppercase">
                JAMMIE AIRLINES · FIRST CLASS
              </p>
              <h3 className="font-meme text-2xl tracking-tight leading-tight mt-0.5 uppercase">
                NOW BOARDING
              </h3>
            </AnimatedHeadline>

            <StampReveal
              mode={mode}
              delay={0.34}
              rotate={-6}
              className="font-mono text-xs font-bold bg-[#FFE45C] text-[#181818] border-2 border-[#181818] shadow-[2px_2px_0px_#181818] px-2.5 py-1 rounded-lg shrink-0 tabular-nums"
            >
              BOARDED ✓
            </StampReveal>
          </div>
        </header>

        {/* Route Banner with Gliding Airplane & Drifting Clouds */}
        <div className="px-5 sm:px-6 py-3.5 bg-[#FFF9EF] border-b-2 border-[#181818] flex items-center justify-between gap-2 overflow-hidden">
          <div>
            <p className="font-mono text-[9px] font-bold text-[#77695E] uppercase">FROM</p>
            <p className="font-meme text-2xl text-[#181818] leading-none">NOW</p>
          </div>

          <InteractiveCartoon mode={mode} burstLabel="WHOOSH!" className="shrink-0">
            <AirplaneCloudsSvg className="w-36 h-16" animated={isAnimated} />
          </InteractiveCartoon>

          <div className="text-right">
            <p className="font-mono text-[9px] font-bold text-[#77695E] uppercase">TO</p>
            <p className="font-meme text-2xl text-[#FF6B35] leading-none">NEXT</p>
          </div>
        </div>

        {/* Passenger & Flight Details */}
        <div className="px-5 sm:px-6 py-4 space-y-3.5">
          <div className="grid grid-cols-3 gap-3 pb-2.5 font-mono">
            <div className="col-span-2">
              <p className="text-[9.5px] text-[#77695E] uppercase">PASSENGER</p>
              <p className="font-meme text-lg text-[#181818] uppercase truncate">
                {receipt.brand_name}
              </p>
            </div>
            <div className="text-right flex flex-col items-end">
              <p className="text-[9.5px] text-[#77695E] uppercase">GATE</p>
              <InteractiveSticker
                mode={mode}
                delay={0.26}
                rotate={2}
                className="mt-0.5 bg-[#8BD3F5] border-2 border-[#181818] px-2 py-0.5 rounded text-xs font-bold tabular-nums"
              >
                J1 · {receipt.receipt_number || '2026'}
              </InteractiveSticker>
            </div>
          </div>

          <AnimatedDottedLine mode={mode} delay={0.22} />

          <div className="space-y-2.5 text-[13px]">
            <SpeechBubbleReveal
              mode={mode}
              index={0}
              className="bg-white border-2 border-[#181818] rounded-xl px-3.5 py-2.5 shadow-[3px_3px_0px_#181818]"
            >
              <p className="font-sticker text-[10.5px] font-bold tracking-[0.06em] text-[#181818]/70 uppercase">
                DEPARTURE · CURRENT VIBE
              </p>
              <p className="text-[#181818] mt-0.5 leading-snug">{receipt.brand_personality}</p>
            </SpeechBubbleReveal>

            <SpeechBubbleReveal
              mode={mode}
              index={1}
              className="bg-[#68B984]/20 border-2 border-[#181818] rounded-xl px-3.5 py-2.5"
            >
              <p className="font-sticker text-[10.5px] font-bold tracking-[0.06em] text-[#25603B] uppercase">
                SMOOTH FLYING · GREEN FLAG ✓
              </p>
              <p className="text-[#181818] mt-0.5 leading-snug">{receipt.green_flag}</p>
            </SpeechBubbleReveal>

            {primaryIssue && (
              <SpeechBubbleReveal
                mode={mode}
                index={2}
                className="bg-[#FF8FAB]/25 border-2 border-[#181818] rounded-xl px-3.5 py-2.5"
              >
                <p className="font-sticker text-[10.5px] font-bold tracking-[0.06em] text-[#B83227] uppercase">
                  TURBULENCE CHECK !
                </p>
                <p className="text-[#181818] mt-0.5 leading-snug">
                  <span className="font-bold">{primaryIssue.title}</span> {primaryIssue.observation}
                </p>
              </SpeechBubbleReveal>
            )}

            <SpeechBubbleReveal
              mode={mode}
              index={3}
              className="bg-[#FFE45C]/50 border-2 border-[#181818] rounded-xl px-3.5 py-2.5"
            >
              <p className="font-sticker text-[10.5px] font-bold tracking-[0.06em] text-[#181818] uppercase">
                CABIN UPGRADE · BETTER ADS
              </p>
              <p className="text-[#181818] font-medium mt-0.5 leading-snug">{destinationNote}</p>
            </SpeechBubbleReveal>
          </div>
        </div>

        {/* Dashed Cut-Out Stub with Interactive Verdict */}
        <footer className="relative bg-[#181818] text-[#FFF9EF] px-5 sm:px-6 pt-3 pb-4">
          <AnimatedDottedLine
            mode={mode}
            delay={0.38}
            className="border-t-2 border-dashed border-white/30 mb-3"
          />
          <span
            aria-hidden="true"
            className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-[#FFF9EF] border-r-2 border-[#181818]"
          />
          <span
            aria-hidden="true"
            className="absolute -right-3 top-0 w-6 h-6 rounded-full bg-[#FFF9EF] border-l-2 border-[#181818]"
          />

          <InteractiveVerdictBox
            mode={mode}
            verdictRevealed={verdictRevealed}
            onRevealVerdict={onRevealVerdict}
            label="BOARDING VERDICT · READY FOR TAKEOFF"
            verdict={receipt.final_verdict}
            theme="dark"
          />

          <div className="mt-3 pt-2.5 border-t border-white/15 flex items-center justify-between font-mono text-[10px] text-[#E9DCCB]/80">
            <span>{receipt.generated_date}</span>
            <span className="font-bold text-[#FF6B35] tracking-[0.16em]">MADE WITH JAMMIE</span>
          </div>
        </footer>
      </article>
    </PaperUnfoldShell>
  );
}
