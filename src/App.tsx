import { useCallback, useEffect, useRef, useState } from 'react';
import {
  pickRandomTemplate,
  type BrandReceiptData,
  type ReceiptTemplateId,
} from './types/receipt';
import { readSharedReceiptFromUrl } from './utils/receiptShare';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { GeneratorSection, type OptionalBrandDetails } from './components/GeneratorSection';
import { ReceiptPreviewSection } from './components/ReceiptPreviewSection';
import { MemeLabSection } from './components/MemeLabSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ExampleReceiptSection } from './components/ExampleReceiptSection';
import { WhySection } from './components/WhySection';
import { JammiePromoSection } from './components/JammiePromoSection';
import { Footer } from './components/Footer';

const EMPTY_DETAILS: OptionalBrandDetails = {
  brandDescription: '',
  productDescription: '',
  targetAudience: '',
  extraMaterial: '',
};

function validateBrandInputClient(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) {
    return 'Please type a brand name or website URL first (e.g. Nike, Zomato, or yourstartup.com).';
  }
  if (trimmed.length < 2) {
    return 'Enter at least 2 characters so we know which brand to print.';
  }
  if (trimmed.length > 200) {
    return 'Please keep the brand name or URL under 200 characters.';
  }
  if (/^(javascript|data|vbscript|file|ftp):/i.test(trimmed)) {
    return 'Please enter a standard brand name or public https:// website URL.';
  }
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      if (!parsed.hostname || !parsed.hostname.includes('.')) {
        return 'That website URL looks incomplete. Try e.g. https://nike.com or simply Nike.';
      }
    } catch {
      return 'That website URL does not look valid. Try e.g. nike.com or Nike.';
    }
  }
  return null;
}

export default function App() {
  const [brandInput, setBrandInput] = useState('');
  const [details, setDetails] = useState<OptionalBrandDetails>(EMPTY_DETAILS);
  const [showContextField, setShowContextField] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [loadingQuery, setLoadingQuery] = useState('');
  const [apiError, setApiError] = useState<string | null>(null);

  const [currentReceipt, setCurrentReceipt] = useState<BrandReceiptData | null>(null);
  const [activeTemplate, setActiveTemplate] = useState<ReceiptTemplateId>('cafe');
  const [receiptHistory, setReceiptHistory] = useState<BrandReceiptData[]>([]);
  const [isSharedView, setIsSharedView] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const inFlightRef = useRef(false);
  const lastTemplateRef = useRef<ReceiptTemplateId | null>(null);

  // Hydrate shared receipt & exact creative template if opened via ?r=... URL
  useEffect(() => {
    const shared = readSharedReceiptFromUrl();
    if (shared) {
      setCurrentReceipt(shared.receipt);
      setActiveTemplate(shared.templateId);
      lastTemplateRef.current = shared.templateId;
      setReceiptHistory([shared.receipt]);
      setIsSharedView(true);
      window.setTimeout(() => {
        document.getElementById('receipt-preview')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 250);
    }
  }, []);

  const focusGenerator = useCallback(() => {
    const el = document.getElementById('generator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 350);
  }, []);

  const handleGenerate = useCallback(
    async (overrideBrand?: string) => {
      if (inFlightRef.current) return;

      const queryToUse = (overrideBrand ?? brandInput).trim();
      if (overrideBrand) {
        setBrandInput(overrideBrand);
        setDetails(EMPTY_DETAILS);
        setShowContextField(false);
      }

      const clientErr = validateBrandInputClient(queryToUse);
      if (clientErr) {
        setValidationError(clientErr);
        inputRef.current?.focus();
        return;
      }

      setValidationError(null);
      setApiError(null);
      setIsSharedView(false);
      setLoadingQuery(queryToUse);
      setIsLoading(true);
      inFlightRef.current = true;

      if (window.location.search.includes('r=')) {
        const cleanUrl = new URL(window.location.href);
        cleanUrl.searchParams.delete('r');
        window.history.replaceState({}, '', cleanUrl.toString());
      }

      window.setTimeout(() => {
        document.getElementById('receipt-preview')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 60);

      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 45000);

      try {
        const res = await fetch('/api/generate-receipt', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            input: queryToUse,
            brandDescription: overrideBrand ? '' : details.brandDescription.trim(),
            productDescription: overrideBrand ? '' : details.productDescription.trim(),
            targetAudience: overrideBrand ? '' : details.targetAudience.trim(),
            extraMaterial: overrideBrand ? '' : details.extraMaterial.trim(),
          }),
          signal: controller.signal,
        });

        const data = (await res.json().catch(() => ({}))) as {
          receipt?: BrandReceiptData;
          error?: string;
        };

        if (!res.ok || !data.receipt) {
          throw new Error(
            data.error || 'Could not print that receipt right now. Please try again.'
          );
        }

        const nextTemplate = pickRandomTemplate(lastTemplateRef.current);
        lastTemplateRef.current = nextTemplate;
        setActiveTemplate(nextTemplate);

        setCurrentReceipt(data.receipt);
        setReceiptHistory((prev) => [data.receipt!, ...prev].slice(0, 6));
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          setApiError(
            'The receipt printer took too long to respond. Please check your connection and try again.'
          );
        } else {
          setApiError(
            err instanceof Error
              ? err.message
              : 'Something went wrong while printing your receipt. Please try again.'
          );
        }
      } finally {
        window.clearTimeout(timeoutId);
        setIsLoading(false);
        inFlightRef.current = false;
      }
    },
    [brandInput, details]
  );

  const handleTryAnotherDesign = useCallback(() => {
    setActiveTemplate((curr) => {
      const next = pickRandomTemplate(curr);
      lastTemplateRef.current = next;
      return next;
    });
  }, []);

  const handleSelectTemplate = useCallback((id: ReceiptTemplateId) => {
    lastTemplateRef.current = id;
    setActiveTemplate(id);
  }, []);

  const handleGenerateAnother = useCallback(() => {
    setBrandInput('');
    setDetails(EMPTY_DETAILS);
    setValidationError(null);
    setApiError(null);
    focusGenerator();
  }, [focusGenerator]);

  const handleProvideMoreEvidence = useCallback(() => {
    if (currentReceipt && !brandInput.trim()) {
      setBrandInput(currentReceipt.brand_name);
    }
    setShowContextField(true);
    focusGenerator();
  }, [currentReceipt, brandInput, focusGenerator]);

  return (
    <div className="min-h-screen flex flex-col text-[#181818]">
      <Navbar onCreateReceipt={focusGenerator} />

      <main className="flex-1">
        <HeroSection
          brandInput={brandInput}
          onBrandInputChange={(val) => {
            setBrandInput(val);
            if (validationError) setValidationError(null);
          }}
          onSubmit={handleGenerate}
          isLoading={isLoading}
          validationError={validationError}
        />

        <ReceiptPreviewSection
          receipt={currentReceipt}
          activeTemplate={activeTemplate}
          history={receiptHistory}
          isLoading={isLoading}
          loadingQuery={loadingQuery}
          error={apiError}
          isSharedView={isSharedView}
          onTryAnotherDesign={handleTryAnotherDesign}
          onSelectTemplate={handleSelectTemplate}
          onSelectHistoryReceipt={(item) => {
            setCurrentReceipt(item);
            setIsSharedView(false);
            setApiError(null);
          }}
          onGenerateAnother={handleGenerateAnother}
          onRetry={() => handleGenerate(loadingQuery || brandInput)}
          onProvideMoreEvidence={handleProvideMoreEvidence}
        />

        <GeneratorSection
          brandInput={brandInput}
          details={details}
          onBrandInputChange={(val) => {
            setBrandInput(val);
            if (validationError) setValidationError(null);
          }}
          onDetailsChange={setDetails}
          onSubmit={handleGenerate}
          isLoading={isLoading}
          validationError={validationError}
          inputRef={inputRef}
          showContextField={showContextField}
          onToggleContextField={setShowContextField}
        />

        <MemeLabSection onRoastMyBrand={focusGenerator} />

        <ExampleReceiptSection onTryRealBrand={focusGenerator} />

        <HowItWorksSection />

        <WhySection />

        <JammiePromoSection onMakeAnotherReceipt={handleGenerateAnother} />
      </main>

      <Footer onCreateReceipt={focusGenerator} />
    </div>
  );
}
