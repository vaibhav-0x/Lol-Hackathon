import { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, Download, LayoutGrid, Shuffle } from 'lucide-react';
import {
  DEMO_CHAI_AND_CODE_RECEIPT,
  pickRandomTemplate,
  RECEIPT_TEMPLATES,
  type ReceiptTemplateId,
} from '../types/receipt';
import { ReceiptTemplateRenderer } from './ReceiptTemplateRenderer';
import { ReceiptTemplateSelector } from './ReceiptTemplateSelector';
import { downloadReceiptAsPng } from '../utils/receiptShare';

interface ExampleReceiptSectionProps {
  onTryRealBrand: () => void;
}

const ANATOMY_ITEMS = [
  {
    code: '01',
    bg: 'bg-[#FF8FAB]',
    label: 'Alive With Cartoon Motion',
    detail:
      'Steaming coffee, swaying flowers, waving doctors, flying planes, and twinkling crystal balls — every format has its own animations.',
  },
  {
    code: '02',
    bg: 'bg-[#FFE45C]',
    label: '8 Interactive Creative Formats',
    detail:
      'Tap the cartoons, hover the stickers, reveal the final verdict, or replay the printer animation whenever you like.',
  },
  {
    code: '03',
    bg: 'bg-[#68B984]',
    label: 'Animated Online. Crisp PNG to Share.',
    detail:
      'Enjoy the full interactive show on the site, then download a clean, fully rendered high-res PNG ready for Instagram or WhatsApp.',
  },
];

export function ExampleReceiptSection({ onTryRealBrand }: ExampleReceiptSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const staticDemoRef = useRef<HTMLDivElement | null>(null);
  const [demoTemplate, setDemoTemplate] = useState<ReceiptTemplateId>('cafe');
  const [demoVerdictRevealed, setDemoVerdictRevealed] = useState(true);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [downloadingDemo, setDownloadingDemo] = useState(false);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const activeMeta =
    RECEIPT_TEMPLATES.find((t) => t.id === demoTemplate) ?? RECEIPT_TEMPLATES[0];

  const handleShuffleDemo = () => {
    setDemoTemplate((curr) => pickRandomTemplate(curr));
    setDemoVerdictRevealed(true);
  };

  const handleDownloadDemo = async () => {
    if (!staticDemoRef.current || downloadingDemo) return;
    setDownloadingDemo(true);
    try {
      const filename = await downloadReceiptAsPng(
        staticDemoRef.current,
        DEMO_CHAI_AND_CODE_RECEIPT,
        demoTemplate
      );
      setDemoNotice(`Saved static PNG: ${filename}`);
      window.setTimeout(() => setDemoNotice(null), 3000);
    } catch {
      setDemoNotice('Could not save sample image.');
    } finally {
      setDownloadingDemo(false);
    }
  };

  return (
    <section
      id="example-receipt"
      className="py-16 sm:py-24 scroll-mt-16 border-t-[2.5px] border-[#181818]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Explanation Column */}
          <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <div className="space-y-3">
              <span className="inline-block bg-[#FFE45C] border-2 border-[#181818] shadow-[3px_3px_0px_#181818] px-3 py-1 rounded-lg font-mono text-[10.5px] font-bold tracking-[0.12em] text-[#181818] uppercase">
                ILLUSTRATIVE DEMO — NOT A REAL BRAND ANALYSIS
              </span>
              <h2 className="font-meme text-3xl sm:text-4xl tracking-tight text-[#181818] uppercase leading-[1.08] text-balance">
                MEET &ldquo;CHAI &amp; CODE&rdquo; IN 8 ANIMATED DESIGNS.
              </h2>
              <p className="text-base text-[#181818]/75 font-medium leading-relaxed">
                Every brand you print gets dealt a surprise animated receipt format. Shuffle the
                demo below to preview all 8 creative templates with zero waiting.
              </p>
            </div>

            <div className="space-y-3.5">
              {ANATOMY_ITEMS.map((item) => (
                <div
                  key={item.code}
                  className="bg-white rounded-2xl p-4 comic-card-sm flex items-start gap-3.5"
                >
                  <span
                    className={`font-mono text-xs font-bold shrink-0 w-8 h-8 rounded-lg ${item.bg} border-2 border-[#181818] flex items-center justify-center text-[#181818] tabular-nums`}
                  >
                    {item.code}
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#181818]">{item.label}</h3>
                    <p className="text-xs sm:text-sm text-[#181818]/75 mt-0.5 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onTryRealBrand}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-meme tracking-wide text-white bg-[#FF6B35] rounded-xl comic-btn whitespace-nowrap cursor-pointer"
              >
                <span>PRINT A REAL BRAND</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleDownloadDemo}
                disabled={downloadingDemo}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-[#181818] bg-white hover:bg-[#FFE45C] rounded-xl comic-btn whitespace-nowrap cursor-pointer disabled:opacity-60"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{downloadingDemo ? 'Saving...' : 'Download Demo PNG'}</span>
              </button>
            </div>

            {demoNotice && (
              <p
                className="text-xs font-bold text-[#181818] bg-[#68B984]/40 border border-[#181818] inline-block px-3 py-1 rounded-lg"
                role="status"
              >
                {demoNotice}
              </p>
            )}
          </div>

          {/* Right Animated Demo Template Column */}
          <div className="lg:col-span-7 flex flex-col items-center order-1 lg:order-2">
            <div className="mb-3 w-full max-w-[468px] flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="text-xs font-bold text-[#181818]/75">
                Previewing:{' '}
                <strong className="font-mono text-[#181818] bg-[#8BD3F5] border border-[#181818] px-2 py-0.5 rounded uppercase">
                  {activeMeta.name}
                </strong>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShuffleDemo}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#181818] bg-[#FFE45C] hover:bg-[#FF8FAB] rounded-lg comic-btn cursor-pointer whitespace-nowrap"
                >
                  <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>TRY ANOTHER DESIGN ↻</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryOpen(true)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold text-[#181818] bg-white hover:bg-[#C8B6FF] rounded-lg comic-btn cursor-pointer whitespace-nowrap"
                >
                  <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>ALL 8</span>
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={demoTemplate}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="w-full flex justify-center"
              >
                <ReceiptTemplateRenderer
                  receipt={DEMO_CHAI_AND_CODE_RECEIPT}
                  templateId={demoTemplate}
                  mode="animated"
                  verdictRevealed={demoVerdictRevealed}
                  onRevealVerdict={() => setDemoVerdictRevealed(true)}
                />
              </motion.div>
            </AnimatePresence>

            <p className="mt-1.5 text-[11.5px] font-medium text-[#181818]/65 text-center">
              Tap the cartoon illustration or shuffle formats to test all 8 animations!
            </p>
          </div>
        </div>
      </div>

      {/* Off-Screen Static PNG Capture for Demo Download */}
      <div
        aria-hidden="true"
        className="fixed -left-[10000px] top-0 w-[484px] pointer-events-none select-none -z-10"
      >
        <ReceiptTemplateRenderer
          receipt={DEMO_CHAI_AND_CODE_RECEIPT}
          templateId={demoTemplate}
          mode="static"
          verdictRevealed={true}
          exportRef={staticDemoRef}
        />
      </div>

      <ReceiptTemplateSelector
        isOpen={galleryOpen}
        activeTemplate={demoTemplate}
        onSelect={(id) => {
          setDemoTemplate(id);
          setDemoVerdictRevealed(true);
        }}
        onClose={() => setGalleryOpen(false)}
      />
    </section>
  );
}
