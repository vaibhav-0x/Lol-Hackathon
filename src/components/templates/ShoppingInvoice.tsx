import { ShoppingBagsSvg } from './CartoonIllustrations';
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

export function ShoppingInvoice({
  receipt,
  mode = 'animated',
  verdictRevealed = true,
  onRevealVerdict,
}: TemplateSharedProps) {
  const { isAnimated } = useReceiptMotion(mode);
  const primaryIssue = receipt.red_flags[0];

  const rows = [
    {
      sku: '01',
      sticker: 'VIBE',
      stickerBg: 'bg-[#FFE45C]',
      label: 'Brand Identity',
      detail: receipt.brand_personality,
    },
    {
      sku: '02',
      sticker: '100%',
      stickerBg: 'bg-[#68B984]',
      label: 'Green Flag ✓',
      detail: receipt.green_flag,
    },
    {
      sku: '03',
      sticker: primaryIssue ? 'FIX!' : 'BOOST',
      stickerBg: primaryIssue ? 'bg-[#FF8FAB]' : 'bg-[#8BD3F5]',
      label: primaryIssue ? 'Observed Issue' : 'Ad Opportunity',
      detail: primaryIssue ? primaryIssue.title : receipt.advertising_opportunity,
    },
  ];

  return (
    <PaperUnfoldShell templateId="invoice" mode={mode} className="w-full max-w-[440px]">
      <article
        aria-label={`Retail shopping invoice for ${receipt.brand_name}`}
        className="w-full bg-[#FFFCF5] border-[2.5px] border-[#181818] rounded-2xl overflow-hidden receipt-shadow text-[#181818]"
      >
        {/* Modern Boutique Header with Bouncing Shopping Bags */}
        <header className="px-5 sm:px-6 pt-4 pb-4 bg-[#FFF9EF] border-b-[2.5px] border-[#181818]">
          {receipt.is_demo && (
            <p className="font-mono text-[9.5px] font-bold tracking-[0.14em] text-[#FF6B35] uppercase text-center mb-2">
              ILLUSTRATIVE DEMO — NOT A REAL BRAND ANALYSIS
            </p>
          )}
          <div className="flex items-center justify-between gap-3">
            <AnimatedHeadline mode={mode} delay={0.14}>
              <InteractiveSticker
                mode={mode}
                delay={0.2}
                rotate={-2}
                className="bg-[#C8B6FF] border-2 border-[#181818] px-2 py-0.5 rounded-md font-mono text-[9.5px] font-bold tracking-[0.14em] uppercase"
              >
                INVOICE #{receipt.receipt_number || 'INV-2026'}
              </InteractiveSticker>
              <h3 className="font-meme text-2xl tracking-tight text-[#181818] leading-tight mt-1.5 uppercase">
                {receipt.brand_name}
              </h3>
              <p className="font-mono text-[10.5px] font-bold text-[#77695E] mt-0.5 uppercase">
                BRAND SHOPPING BAG · {receipt.generated_date}
              </p>
            </AnimatedHeadline>

            <InteractiveCartoon mode={mode} burstLabel="SOLD!" className="shrink-0">
              <ShoppingBagsSvg className="w-24 h-18" animated={isAnimated} />
            </InteractiveCartoon>
          </div>
        </header>

        {/* Itemised Sticker Rows */}
        <div className="px-5 sm:px-6 py-4 space-y-3">
          {rows.map((row, idx) => (
            <SpeechBubbleReveal
              key={row.sku}
              mode={mode}
              index={idx}
              className="flex items-start justify-between gap-3 bg-white border-2 border-[#181818] rounded-xl p-3 shadow-[3px_3px_0px_#181818]"
            >
              <div className="space-y-0.5 min-w-0">
                <p className="font-sticker text-[11px] font-bold text-[#181818]/70 uppercase">
                  {row.sku} · {row.label}
                </p>
                <p className="text-[12.5px] text-[#181818] leading-snug">{row.detail}</p>
              </div>
              <InteractiveSticker
                mode={mode}
                delay={0.28 + idx * 0.08}
                rotate={idx % 2 === 0 ? 4 : -4}
                className={`shrink-0 ${row.stickerBg} border-2 border-[#181818] px-2 py-0.5 rounded-md font-mono text-[10px] font-bold text-[#181818] shadow-[2px_2px_0px_#181818]`}
              >
                {row.sticker}
              </InteractiveSticker>
            </SpeechBubbleReveal>
          ))}

          {/* Bonus Charge */}
          <AnimatedDottedLine mode={mode} delay={0.34} />

          <div className="flex items-baseline justify-between gap-3 text-xs font-mono pt-1">
            <span className="text-[#77695E] font-bold">SURPRISE ITEM:</span>
            <span className="font-bold text-[#FF6B35] text-right">{receipt.unexpected_charge}</span>
          </div>

          {/* Static Funny Final Verdict Box (never invents fake counting monetary totals) */}
          <div className="bg-[#181818] text-[#FFF9EF] rounded-xl p-4 border-2 border-[#181818]">
            <InteractiveVerdictBox
              mode={mode}
              verdictRevealed={verdictRevealed}
              onRevealVerdict={onRevealVerdict}
              label="FINAL BRAND VERDICT"
              verdict={receipt.final_verdict}
              theme="dark"
            />
          </div>
        </div>

        <footer className="px-5 sm:px-6 py-3 bg-[#FFF9EF] border-t-2 border-[#181818] flex items-center justify-between font-mono text-[10px]">
          <span className="text-[#77695E] font-bold">CONFIDENCE: {receipt.confidence.toUpperCase()}</span>
          <span className="font-bold text-[#FF6B35] tracking-[0.14em]">MADE WITH JAMMIE</span>
        </footer>
      </article>
    </PaperUnfoldShell>
  );
}
