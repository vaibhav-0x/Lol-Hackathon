import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Lightbulb,
  Megaphone,
  Target,
} from 'lucide-react';
import type { BrandReceiptData, EvidenceRedFlag } from '../types/receipt';

interface BrandInsightsSectionProps {
  receipt: BrandReceiptData;
  onProvideMoreEvidence: () => void;
}

function RedFlagCard({ flag, index }: { flag: EvidenceRedFlag; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 comic-card-sm space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10.5px] font-bold tracking-[0.1em] bg-[#F07167] text-white border border-[#181818] px-2 py-0.5 rounded uppercase">
              OBSERVED ISSUE 0{index + 1}
            </span>
            <span className="font-mono text-[10.5px] font-bold text-[#181818]/75 uppercase">
              CONFIDENCE: {flag.confidence}
            </span>
          </div>
          <h4 className="font-display text-lg sm:text-xl font-bold text-[#181818] leading-snug pt-0.5">
            {flag.title}
          </h4>
        </div>
      </div>

      {/* Clean, readable professional layout */}
      <div className="space-y-3 text-sm leading-relaxed">
        <div>
          <p className="font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#181818]/65 uppercase mb-0.5">
            WHAT WE OBSERVED
          </p>
          <p className="text-[#181818]">{flag.observation}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="bg-[#FFF9EF] border-2 border-[#181818]/15 rounded-xl p-3.5">
            <p className="font-mono text-[10px] font-bold tracking-[0.1em] text-[#181818]/65 uppercase mb-1">
              EVIDENCE
            </p>
            <p className="text-xs sm:text-[13px] text-[#181818] leading-relaxed">{flag.evidence}</p>
          </div>
          <div className="bg-[#FFF9EF] border-2 border-[#181818]/15 rounded-xl p-3.5">
            <p className="font-mono text-[10px] font-bold tracking-[0.1em] text-[#181818]/65 uppercase mb-1">
              WHERE WE FOUND IT
            </p>
            <p className="text-xs sm:text-[13px] text-[#181818] leading-relaxed">{flag.source}</p>
          </div>
        </div>
      </div>

      {/* Expandable HOW TO FIX THIS Button */}
      <div className="pt-1">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold tracking-[0.04em] text-[#181818] bg-[#FFE45C] hover:bg-[#FF6B35] hover:text-white rounded-xl comic-btn cursor-pointer"
        >
          <span>{expanded ? 'HIDE FIX GUIDE' : 'HOW TO FIX THIS'}</span>
          {expanded ? (
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {expanded && (
        <div className="mt-2 pt-4 border-t-2 border-dashed border-[#181818]/20 space-y-4 text-sm">
          <div>
            <p className="font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#181818] uppercase mb-1">
              RECOMMENDED IMPROVEMENT
            </p>
            <p className="text-[#181818] font-medium leading-relaxed">{flag.recommendation}</p>
          </div>

          <div>
            <p className="font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#181818]/65 uppercase mb-1">
              BUSINESS IMPACT
            </p>
            <p className="text-[#181818]/80 leading-relaxed">{flag.business_impact}</p>
          </div>

          <div className="bg-[#FFF9EF] border-2 border-[#181818] shadow-[3px_3px_0px_#FFE45C] rounded-xl p-4">
            <p className="font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#FF6B35] uppercase mb-1">
              EXAMPLE IMPROVED COPY
            </p>
            <p className="font-display text-base font-bold text-[#181818] leading-snug">
              &ldquo;{flag.example_improvement}&rdquo;
            </p>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-[#181818]/75">
            <Target className="w-4 h-4 text-[#FF6B35] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-[#181818]">Practical next step:</strong> Apply this clearer
              wording to your primary landing page first, then test it as the hook in your next ad.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export function BrandInsightsSection({
  receipt,
  onProvideMoreEvidence,
}: BrandInsightsSectionProps) {
  const isInsufficient = receipt.analysis_type === 'INSUFFICIENT EVIDENCE';
  const hasRedFlags = receipt.red_flags.length > 0;

  return (
    <div className="w-full max-w-3xl mx-auto mt-12 space-y-6">
      {/* Section Header */}
      <div className="space-y-2.5 text-center sm:text-left">
        <span className="inline-block bg-[#8BD3F5] border-2 border-[#181818] shadow-[3px_3px_0px_#181818] px-3 py-1 rounded-lg font-mono text-[10.5px] font-bold tracking-[0.12em] text-[#181818] uppercase">
          EVIDENCE-BASED REAL TALK
        </span>
        <h3 className="font-meme text-2xl sm:text-4xl tracking-tight text-[#181818] uppercase leading-tight">
          FUNNY RECEIPT. SERIOUS IMPROVEMENTS.
        </h3>
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs font-medium text-[#181818]/75 pt-0.5">
          <span>
            Status: <strong className="text-[#181818] font-mono">{receipt.analysis_type}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Confidence: <strong className="text-[#181818] font-mono">{receipt.confidence}</strong>
          </span>
          {receipt.sources_reviewed.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>Sources: {receipt.sources_reviewed.join(', ')}</span>
            </>
          )}
        </div>
      </div>

      {/* Case 1: Insufficient Evidence */}
      {isInsufficient && (
        <div className="bg-white rounded-2xl p-6 sm:p-7 comic-card-sm space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#FFE45C] border-2 border-[#181818] text-[#181818] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#181818]">
              <Info className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <p className="font-meme text-lg text-[#181818] uppercase">
                NOT ENOUGH RECEIPTS TO JUDGE.
              </p>
              <p className="text-sm sm:text-base text-[#181818]/80 leading-relaxed">
                We never invent fake red flags just to be dramatic. Share a few quick details below
                so we can run a genuine, evidence-based brand breakdown:
              </p>
            </div>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm font-medium text-[#181818] pl-1">
            <li className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold bg-[#FFE45C] border border-[#181818] px-1.5 py-0.5 rounded">
                01
              </span>
              <span>A short brand description</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold bg-[#FF8FAB] border border-[#181818] px-1.5 py-0.5 rounded">
                02
              </span>
              <span>A product or service description</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold bg-[#8BD3F5] border border-[#181818] px-1.5 py-0.5 rounded">
                03
              </span>
              <span>Your target audience</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold bg-[#C8B6FF] border border-[#181818] px-1.5 py-0.5 rounded">
                04
              </span>
              <span>Website copy or marketing material</span>
            </li>
          </ul>

          <div className="pt-1">
            <button
              type="button"
              onClick={onProvideMoreEvidence}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#FF6B35] rounded-xl comic-btn cursor-pointer"
            >
              <span>Add Brand Details &amp; Re-Analyse</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Case 2: Evidence-Based Red Flags Found */}
      {!isInsufficient && hasRedFlags && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-[0.08em] text-[#181818] uppercase">
            <AlertTriangle className="w-4 h-4 text-[#F07167]" aria-hidden="true" />
            <span>
              {receipt.red_flags.length} EVIDENCE-BACKED IMPROVEMENT{' '}
              {receipt.red_flags.length === 1 ? 'AREA' : 'AREAS'} FOUND
            </span>
          </div>
          {receipt.red_flags.map((flag, idx) => (
            <RedFlagCard key={`${flag.title}-${idx}`} flag={flag} index={idx} />
          ))}
        </div>
      )}

      {/* Case 3: No Major Red Flags Found */}
      {!isInsufficient && !hasRedFlags && (
        <div className="bg-white rounded-2xl p-6 comic-card-sm flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-[#68B984] border-2 border-[#181818] text-[#181818] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#181818]">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="font-meme text-lg text-[#181818] uppercase">
              NO DRAMA HERE. YOUR BRAND IS DOING PRETTY WELL.
            </p>
            <p className="text-sm sm:text-base text-[#181818]/80 leading-relaxed">
              We didn&apos;t spot major red flags from the public clues reviewed — here are a few
              smart growth opportunities worth testing next.
            </p>
          </div>
        </div>
      )}

      {/* Constructive Opportunity Playbook (Clean Professional Layout) */}
      <div className="bg-white rounded-2xl p-5 sm:p-7 comic-card-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-2 border-[#181818]/15">
          <h4 className="font-display text-lg sm:text-xl font-bold text-[#181818]">
            Strengths &amp; Actionable Opportunities
          </h4>
          <span className="font-mono text-[10px] font-bold tracking-[0.12em] bg-[#68B984] text-[#181818] border border-[#181818] px-2.5 py-0.5 rounded uppercase">
            PLAYBOOK
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.08em] text-[#181818] uppercase">
              <CheckCircle2 className="w-4 h-4 text-[#68B984] shrink-0" aria-hidden="true" />
              <span>WHAT&apos;S WORKING WELL</span>
            </div>
            <p className="text-sm text-[#181818]/85 leading-relaxed">{receipt.green_flag}</p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.08em] text-[#181818] uppercase">
              <Megaphone className="w-4 h-4 text-[#FF6B35] shrink-0" aria-hidden="true" />
              <span>ADVERTISING OPPORTUNITY</span>
            </div>
            <p className="text-sm text-[#181818]/85 leading-relaxed">
              {receipt.advertising_opportunity}
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.08em] text-[#181818] uppercase">
              <Lightbulb className="w-4 h-4 text-[#FF6B35] shrink-0" aria-hidden="true" />
              <span>IMPROVEMENT OPPORTUNITIES</span>
            </div>
            <ul className="space-y-1.5 text-sm text-[#181818]/85 leading-relaxed">
              {receipt.opportunities.map((opp, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-mono text-xs font-bold text-[#FF6B35] mt-0.5">→</span>
                  <span>{opp}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.08em] text-[#181818] uppercase">
              <Target className="w-4 h-4 text-[#181818] shrink-0" aria-hidden="true" />
              <span>RECOMMENDED NEXT STEP</span>
            </div>
            <p className="text-sm text-[#181818] font-semibold leading-relaxed">
              {receipt.recommended_action}
            </p>
          </div>
        </div>

        {receipt.limitations_note && (
          <p className="pt-3 border-t-2 border-dashed border-[#181818]/15 text-xs text-[#181818]/65 leading-relaxed">
            <strong className="text-[#181818]">Scope note:</strong> {receipt.limitations_note}
          </p>
        )}
      </div>
    </div>
  );
}
