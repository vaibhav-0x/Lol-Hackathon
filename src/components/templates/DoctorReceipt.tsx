import { DoctorCartoonSvg } from './CartoonIllustrations';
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

export function DoctorReceipt({
  receipt,
  mode = 'animated',
  verdictRevealed = true,
  onRevealVerdict,
}: TemplateSharedProps) {
  const { isAnimated } = useReceiptMotion(mode);
  const primaryIssue = receipt.red_flags[0];
  const isInsufficient = receipt.analysis_type === 'INSUFFICIENT EVIDENCE';

  const diagnosisText = primaryIssue
    ? primaryIssue.title
    : isInsufficient
      ? 'Not enough public chart data yet — add brand notes below.'
      : 'Healthy brand vitals — no major marketing issues observed.';

  const symptomsText = primaryIssue
    ? primaryIssue.observation
    : isInsufficient
      ? 'No observable website or campaign evidence retrieved yet.'
      : receipt.green_flag;

  const prescriptionText = primaryIssue
    ? primaryIssue.recommendation
    : receipt.recommended_action;

  return (
    <PaperUnfoldShell templateId="doctor" mode={mode} className="w-full max-w-[440px]">
      <article
        aria-label={`Doctor's prescription receipt for ${receipt.brand_name}`}
        className="w-full bg-[#F7FBFE] border-[2.5px] border-[#181818] rounded-2xl overflow-hidden receipt-shadow text-[#181818]"
      >
        {/* Clinical Top Pad Header with Waving Doctor */}
        <header className="bg-[#2A628F] text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-3 border-b-[2.5px] border-[#181818]">
          <AnimatedHeadline mode={mode} delay={0.14} className="space-y-1">
            <InteractiveSticker
              mode={mode}
              delay={0.2}
              rotate={-2}
              className="bg-[#FFE45C] text-[#181818] border-2 border-[#181818] px-2 py-0.5 rounded-md font-mono text-[9.5px] font-bold tracking-[0.12em] uppercase"
            >
              BRANDLOL CLINIC
            </InteractiveSticker>
            <h3 className="font-handwritten text-3xl leading-none font-bold text-white pt-1">
              Dr. Jammie&apos;s Checkup
            </h3>
            <p className="font-mono text-[10px] text-white/85 uppercase tabular-nums">
              CASE #{receipt.receipt_number || 'RX-2026'} · {receipt.generated_date}
            </p>
          </AnimatedHeadline>

          <div className="shrink-0 bg-white rounded-2xl p-1.5 border-2 border-[#181818] shadow-[3px_3px_0px_#181818]">
            <InteractiveCartoon mode={mode} burstLabel="RX OK!">
              <DoctorCartoonSvg className="w-20 h-16" animated={isAnimated} />
            </InteractiveCartoon>
          </div>
        </header>

        <div className="px-5 sm:px-6 py-4 space-y-3.5 relative bg-[#FCFEFF]">
          {receipt.is_demo && (
            <p className="font-mono text-[9.5px] font-bold tracking-[0.14em] text-[#FF6B35] uppercase text-center pb-2 border-b border-[#D8E7F2]">
              ILLUSTRATIVE DEMO — NOT A REAL BRAND ANALYSIS
            </p>
          )}

          {/* Patient Bar */}
          <div className="flex items-center justify-between gap-3 pb-2.5">
            <div>
              <p className="font-mono text-[9.5px] font-bold tracking-[0.12em] text-[#5B7487] uppercase">
                PATIENT
              </p>
              <p className="font-meme text-lg text-[#181818] uppercase leading-tight">
                {receipt.brand_name}
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[9.5px] font-bold tracking-[0.12em] text-[#5B7487] uppercase">
                CONFIDENCE
              </p>
              <p className="font-mono text-xs font-bold text-[#2A628F] uppercase">
                {receipt.confidence}
              </p>
            </div>
          </div>

          <AnimatedDottedLine mode={mode} delay={0.22} className="border-b-2 border-dashed border-[#BDD5E7]" />

          {/* Structured Clinical Speech Cards */}
          <div className="space-y-3 text-[13px]">
            <SpeechBubbleReveal
              mode={mode}
              index={0}
              className="flex items-start gap-3 bg-white border-2 border-[#181818] rounded-xl p-3 shadow-[3px_3px_0px_#181818]"
            >
              <span className="font-editorial text-3xl font-bold text-[#2A628F] leading-none shrink-0">
                ℞
              </span>
              <div className="space-y-0.5">
                <p className="font-handwritten text-xl font-bold text-[#C65A48] leading-none">
                  Diagnosis
                </p>
                <p className="text-[#181818] font-bold leading-snug">{diagnosisText}</p>
                <p className="text-[#3C505E] text-[12px] leading-snug">{symptomsText}</p>
              </div>
            </SpeechBubbleReveal>

            <SpeechBubbleReveal
              mode={mode}
              index={1}
              className="bg-[#68B984]/20 border-2 border-[#181818] rounded-xl p-3"
            >
              <p className="font-handwritten text-xl font-bold text-[#25603B] leading-none mb-0.5">
                Healthy Vitals (Green Flag ✓)
              </p>
              <p className="text-[#181818] leading-snug">{receipt.green_flag}</p>
            </SpeechBubbleReveal>

            <SpeechBubbleReveal
              mode={mode}
              index={2}
              className="bg-[#8BD3F5]/25 border-2 border-[#181818] rounded-xl p-3"
            >
              <p className="font-handwritten text-xl font-bold text-[#2A628F] leading-none mb-0.5">
                Prescription (Next Dose)
              </p>
              <p className="text-[#181818] font-medium leading-snug">{prescriptionText}</p>
            </SpeechBubbleReveal>
          </div>

          {/* Interactive Final Doctor Verdict */}
          <div className="bg-[#FFF9EF] border-2 border-[#181818] rounded-xl p-3.5">
            <InteractiveVerdictBox
              mode={mode}
              verdictRevealed={verdictRevealed}
              onRevealVerdict={onRevealVerdict}
              label="DOCTOR'S FINAL NOTE"
              verdict={receipt.final_verdict}
              theme="light"
            />
          </div>

          {/* Medical Stamp Landing Effect + Doctor Signature */}
          <div className="pt-2.5 border-t border-[#D8E7F2] flex items-end justify-between gap-4">
            <div className="space-y-0.5">
              <p className="font-handwritten text-2xl font-bold text-[#2A628F] leading-none">
                Dr. Jammie
              </p>
              <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#FF6B35] uppercase">
                MADE WITH JAMMIE
              </p>
            </div>

            <StampReveal
              mode={mode}
              delay={0.44}
              rotate={-7}
              className="border-[2.5px] border-[#C65A48] bg-[#FFF7F5] rounded-lg px-2.5 py-1 text-center shrink-0"
            >
              <p className="font-mono text-[9px] font-bold tracking-[0.12em] text-[#C65A48] uppercase leading-tight">
                MARKETING CHECKUP
              </p>
              <p className="font-mono text-[8px] font-bold text-[#C65A48] uppercase">
                {receipt.analysis_type}
              </p>
            </StampReveal>
          </div>

          <p className="font-mono text-[9px] text-[#5B7487] text-center">
            FICTIONAL MARKETING PRESCRIPTION — NOT MEDICAL ADVICE.
          </p>
        </div>
      </article>
    </PaperUnfoldShell>
  );
}
