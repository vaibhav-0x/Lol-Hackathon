import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  Check,
  Download,
  ExternalLink,
  LayoutGrid,
  Link2,
  Printer,
  RefreshCw,
  RotateCcw,
  Share2,
  Shuffle,
} from 'lucide-react';
import {
  RECEIPT_TEMPLATES,
  type BrandReceiptData,
  type ReceiptTemplateId,
} from '../types/receipt';
import { ReceiptTemplateRenderer } from './ReceiptTemplateRenderer';
import { ReceiptTemplateSelector } from './ReceiptTemplateSelector';
import { PrintConfettiBurst, PrinterAnimation } from './PrinterAnimation';
import { BrandInsightsSection } from './BrandInsightsSection';
import { JammieSliderSection } from './JammieSliderSection';
import {
  buildShareableReceiptUrl,
  copyTextToClipboard,
  downloadReceiptAsPng,
  shareReceipt,
} from '../utils/receiptShare';

interface ReceiptPreviewSectionProps {
  receipt: BrandReceiptData | null;
  activeTemplate: ReceiptTemplateId;
  history: BrandReceiptData[];
  isLoading: boolean;
  loadingQuery: string;
  error: string | null;
  isSharedView: boolean;
  onTryAnotherDesign: () => void;
  onSelectTemplate: (id: ReceiptTemplateId) => void;
  onSelectHistoryReceipt: (item: BrandReceiptData) => void;
  onGenerateAnother: () => void;
  onRetry: () => void;
  onProvideMoreEvidence: () => void;
}

export function ReceiptPreviewSection({
  receipt,
  activeTemplate,
  history,
  isLoading,
  loadingQuery,
  error,
  isSharedView,
  onTryAnotherDesign,
  onSelectTemplate,
  onSelectHistoryReceipt,
  onGenerateAnother,
  onRetry,
  onProvideMoreEvidence,
}: ReceiptPreviewSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  // Points to the dedicated off-screen static capture render (always crisp, fully animated-complete, verdict revealed)
  const staticExportRef = useRef<HTMLDivElement | null>(null);
  const replayTimerRef = useRef<number | null>(null);
  const prevReceiptKeyRef = useRef<string | null>(null);

  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const [isReplayingPrint, setIsReplayingPrint] = useState(false);
  const [printCycle, setPrintCycle] = useState(0);
  const [confettiBurstKey, setConfettiBurstKey] = useState(0);
  const [verdictRevealed, setVerdictRevealed] = useState(true);

  // Trigger playful confetti burst & interactive "Reveal Verdict" whenever a fresh receipt finishes printing
  useEffect(() => {
    if (!receipt || isLoading) return;
    const key = `${receipt.brand_name}-${receipt.receipt_number}`;
    if (prevReceiptKeyRef.current !== key) {
      prevReceiptKeyRef.current = key;
      // Show revealed immediately on shared links or reduced-motion; invite tap-to-reveal on freshly printed receipts
      setVerdictRevealed(isSharedView || Boolean(prefersReducedMotion));
      setConfettiBurstKey((k) => k + 1);
    }
  }, [receipt, isLoading, isSharedView, prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (replayTimerRef.current) {
        window.clearTimeout(replayTimerRef.current);
      }
    };
  }, []);

  if (!isLoading && !error && !receipt) {
    return null;
  }

  const activeTemplateMeta =
    RECEIPT_TEMPLATES.find((t) => t.id === activeTemplate) ?? RECEIPT_TEMPLATES[0];

  const showToast = (msg: string) => {
    setActionFeedback(msg);
    window.setTimeout(() => {
      setActionFeedback((curr) => (curr === msg ? null : curr));
    }, 3600);
  };

  const handlePrintAgain = () => {
    if (!receipt || isLoading || isReplayingPrint) return;
    if (prefersReducedMotion) {
      setPrintCycle((c) => c + 1);
      setVerdictRevealed(true);
      showToast('Receipt refreshed!');
      return;
    }

    setIsReplayingPrint(true);
    setVerdictRevealed(false);

    if (replayTimerRef.current) {
      window.clearTimeout(replayTimerRef.current);
    }

    replayTimerRef.current = window.setTimeout(() => {
      setIsReplayingPrint(false);
      setPrintCycle((c) => c + 1);
      setConfettiBurstKey((k) => k + 1);
    }, 1050);
  };

  const handleRevealVerdict = () => {
    setVerdictRevealed(true);
    setConfettiBurstKey((k) => k + 1);
  };

  const handleDownload = async () => {
    if (!receipt || !staticExportRef.current || isExporting) return;
    setIsExporting(true);
    try {
      const filename = await downloadReceiptAsPng(
        staticExportRef.current,
        receipt,
        activeTemplate
      );
      showToast(`Downloaded high-res static PNG: ${filename}`);
    } catch {
      showToast('Could not export image. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleShare = async () => {
    if (!receipt || !staticExportRef.current || isExporting) return;
    setIsExporting(true);
    try {
      const outcome = await shareReceipt(staticExportRef.current, receipt, activeTemplate);
      if (outcome.kind !== 'cancelled') {
        showToast(outcome.message);
      }
    } catch {
      showToast('Sharing is unavailable right now. Try downloading the PNG image instead.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyLink = async () => {
    if (!receipt) return;
    const shareUrl = buildShareableReceiptUrl(receipt, activeTemplate);
    const copied = await copyTextToClipboard(shareUrl);
    if (copied) {
      setCopiedLink(true);
      showToast('Shareable BrandLOL link copied (includes this exact template)!');
      window.setTimeout(() => setCopiedLink(false), 2600);
    } else {
      showToast('Could not copy link automatically. Try Download Receipt instead.');
    }
  };

  const shareUrl = receipt ? buildShareableReceiptUrl(receipt, activeTemplate) : '';
  const shareCaption = receipt
    ? `Check out ${receipt.brand_name}'s receipt on BRANDLOL by Jammie: "${receipt.final_verdict}"`
    : '';
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${shareCaption}\n${shareUrl}`)}`;
  const linkedinHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareCaption)}&url=${encodeURIComponent(shareUrl)}`;

  const showPrinter = isLoading || isReplayingPrint;

  return (
    <section id="receipt-preview" className="py-8 sm:py-12 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Cartoon Printer Loading or Print Again Replay */}
        {showPrinter && (
          <PrinterAnimation
            brandQuery={isReplayingPrint && receipt ? receipt.brand_name : loadingQuery}
            isReplay={isReplayingPrint}
          />
        )}

        {/* Error State */}
        {!showPrinter && error && (
          <div
            role="alert"
            className="max-w-xl mx-auto bg-white rounded-3xl p-6 sm:p-8 text-center space-y-4 comic-card"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#F07167] border-2 border-[#181818] text-white shadow-[3px_3px_0px_#181818]">
              <AlertCircle className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-meme text-xl sm:text-2xl text-[#181818] uppercase">
                PRINTER PAPER JAM!
              </h3>
              <p className="text-sm text-[#181818]/75 font-medium leading-relaxed">{error}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#FF6B35] rounded-xl comic-btn cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Try Printing Again</span>
              </button>
              <button
                type="button"
                onClick={onGenerateAnother}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#181818] bg-[#FFE45C] rounded-xl comic-btn cursor-pointer"
              >
                <span>Enter Another Brand</span>
              </button>
            </div>
          </div>
        )}

        {/* Generated Animated Receipt Display + Actionable Insights + Jammie Slider */}
        {!showPrinter && !error && receipt && (
          <div className="flex flex-col items-center">
            {isSharedView && (
              <div className="mb-5 text-center space-y-1.5">
                <span className="inline-block bg-[#C8B6FF] border-2 border-[#181818] shadow-[3px_3px_0px_#181818] px-3 py-1 rounded-lg font-mono text-[11px] font-bold tracking-[0.12em] text-[#181818] uppercase">
                  SHARED BRANDLOL RECEIPT
                </span>
                <p className="text-sm font-medium text-[#181818]/75">
                  Someone exposed this brand to you. Try shuffling the design or roast your own!
                </p>
              </div>
            )}

            {/* Session Receipt History Switcher */}
            {history.length > 1 && (
              <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
                <span className="font-mono text-xs font-bold text-[#181818]/70 mr-1 uppercase">
                  This session:
                </span>
                {history.map((item) => {
                  const active =
                    item.brand_name === receipt.brand_name &&
                    item.receipt_number === receipt.receipt_number;
                  return (
                    <button
                      key={`${item.brand_name}-${item.receipt_number}`}
                      type="button"
                      onClick={() => onSelectHistoryReceipt(item)}
                      className={`px-3 py-1.5 text-xs font-bold rounded-lg border-2 border-[#181818] transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#181818] text-[#FFE45C] shadow-[2px_2px_0px_#FF6B35]'
                          : 'bg-white text-[#181818] hover:bg-[#FFE45C] shadow-[2px_2px_0px_#181818]'
                      }`}
                    >
                      {item.brand_name}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Animated Preview Controls Bar */}
            <div className="mb-3 w-full max-w-[484px] flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#181818]/75">
                <span className="font-mono text-[#181818] bg-[#8BD3F5] border border-[#181818] px-2 py-0.5 rounded uppercase">
                  {activeTemplateMeta.name}
                </span>
                <span className="text-[11px] text-[#181818]/65 hidden sm:inline">
                  Animated Preview
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onTryAnotherDesign}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold tracking-[0.02em] text-[#181818] bg-[#FFE45C] hover:bg-[#FF8FAB] rounded-xl comic-btn cursor-pointer whitespace-nowrap"
                >
                  <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>TRY ANOTHER DESIGN ↻</span>
                </button>

                <button
                  type="button"
                  onClick={() => setGalleryOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[#181818] bg-white hover:bg-[#C8B6FF] rounded-xl comic-btn cursor-pointer whitespace-nowrap"
                >
                  <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>CHOOSE</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrintAgain}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[#181818] bg-white hover:bg-[#8BD3F5] rounded-xl comic-btn cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>PRINT AGAIN</span>
                </button>
              </div>
            </div>

            {/* Live Animated Receipt Stage + Confetti Pop */}
            <div className="relative w-full flex justify-center">
              <PrintConfettiBurst burstKey={confettiBurstKey} />

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${receipt.brand_name}-${receipt.receipt_number}-${activeTemplate}-${printCycle}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full flex justify-center"
                >
                  <ReceiptTemplateRenderer
                    receipt={receipt}
                    templateId={activeTemplate}
                    mode="animated"
                    verdictRevealed={verdictRevealed}
                    onRevealVerdict={handleRevealVerdict}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="mt-1.5 text-[11.5px] font-medium text-[#181818]/65 text-center">
              Tip: Click the cartoon illustration or hover the stickers! Downloads export a clean high-res PNG.
            </p>

            {/* Feedback Toast */}
            <div className="min-h-[26px] mt-2 flex items-center justify-center" aria-live="polite">
              {actionFeedback && (
                <p className="text-xs sm:text-sm font-bold text-[#181818] bg-[#68B984]/35 border border-[#181818] px-3 py-1 rounded-lg text-center">
                  {actionFeedback}
                </p>
              )}
            </div>

            {/* 4 Expressive Receipt Action Buttons */}
            <div className="mt-2.5 w-full max-w-[464px] grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleDownload}
                disabled={isExporting}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-bold text-white bg-[#FF6B35] hover:bg-[#e85a27] rounded-xl comic-btn cursor-pointer disabled:opacity-60 whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{isExporting ? 'Preparing PNG...' : 'Download PNG Receipt'}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                disabled={isExporting}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-bold text-[#181818] bg-[#FFE45C] hover:bg-[#ffd829] rounded-xl comic-btn cursor-pointer disabled:opacity-60 whitespace-nowrap"
              >
                <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Share Receipt</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-[#181818] bg-white hover:bg-[#8BD3F5] rounded-xl comic-btn cursor-pointer whitespace-nowrap"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4 text-[#181818] shrink-0" aria-hidden="true" />
                    <span>Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Link2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Copy Receipt Link</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onGenerateAnother}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-[#181818] bg-white hover:bg-[#FF8FAB] rounded-xl comic-btn cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Roast Another Brand</span>
              </button>
            </div>

            {/* Direct Social Share Destinations */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-bold text-[#181818]/75">
              <span>Share directly:</span>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#181818] hover:text-[#FF6B35] underline decoration-2 underline-offset-4 transition-colors"
              >
                WhatsApp
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#181818] hover:text-[#FF6B35] underline decoration-2 underline-offset-4 transition-colors"
              >
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={xHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#181818] hover:text-[#FF6B35] underline decoration-2 underline-offset-4 transition-colors"
              >
                X / Twitter
              </a>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={handleDownload}
                className="text-[#181818] hover:text-[#FF6B35] underline decoration-2 underline-offset-4 transition-colors cursor-pointer"
              >
                Save PNG for Instagram
              </button>
            </div>

            {/* Checked Public Website Sources */}
            {receipt.sources && receipt.sources.length > 0 && (
              <div className="mt-5 max-w-md w-full pt-4 border-t-2 border-dashed border-[#181818]/20 text-center">
                <p className="font-mono text-[10.5px] font-bold text-[#181818]/65 uppercase mb-1.5">
                  Public website source retrieved
                </p>
                <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs">
                  {receipt.sources.map((src) => (
                    <a
                      key={src.url}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#181818] hover:text-[#FF6B35] underline underline-offset-2 transition-colors max-w-[260px] truncate"
                    >
                      <span className="truncate">{src.title}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* ACTIONABLE MARKETING INSIGHTS */}
            <BrandInsightsSection
              receipt={receipt}
              onProvideMoreEvidence={onProvideMoreEvidence}
            />

            {/* INTERACTIVE JAMMIE ADVERTISING SLIDER */}
            <JammieSliderSection receipt={receipt} />
          </div>
        )}
      </div>

      {/* Dedicated Off-Screen Static Export Render:
          Guarantees 100% crisp, unclipped, verdict-revealed, non-mid-animation PNG captures! */}
      {receipt && (
        <div
          aria-hidden="true"
          className="fixed -left-[10000px] top-0 w-[484px] pointer-events-none select-none -z-10"
        >
          <ReceiptTemplateRenderer
            receipt={receipt}
            templateId={activeTemplate}
            mode="static"
            verdictRevealed={true}
            exportRef={staticExportRef}
          />
        </div>
      )}

      <ReceiptTemplateSelector
        isOpen={galleryOpen}
        activeTemplate={activeTemplate}
        onSelect={onSelectTemplate}
        onClose={() => setGalleryOpen(false)}
      />
    </section>
  );
}
