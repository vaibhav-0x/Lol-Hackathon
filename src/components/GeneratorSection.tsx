import React from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Loader2 } from 'lucide-react';

const SAMPLE_BRANDS = ['Nike', 'Zomato', 'Apple', 'Duolingo', 'Spotify', 'stripe.com'];

export interface OptionalBrandDetails {
  brandDescription: string;
  productDescription: string;
  targetAudience: string;
  extraMaterial: string;
}

interface GeneratorSectionProps {
  brandInput: string;
  details: OptionalBrandDetails;
  onBrandInputChange: (val: string) => void;
  onDetailsChange: (next: OptionalBrandDetails) => void;
  onSubmit: (overrideBrand?: string) => void;
  isLoading: boolean;
  validationError: string | null;
  inputRef: React.RefObject<HTMLInputElement | null>;
  showContextField: boolean;
  onToggleContextField: (open: boolean) => void;
}

export function GeneratorSection({
  brandInput,
  details,
  onBrandInputChange,
  onDetailsChange,
  onSubmit,
  isLoading,
  validationError,
  inputRef,
  showContextField,
  onToggleContextField,
}: GeneratorSectionProps) {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoading) {
      onSubmit();
    }
  };

  return (
    <section id="generator" className="py-8 sm:py-12 scroll-mt-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl p-6 sm:p-10 comic-card relative">
          {/* Comic speech-bubble corner accent */}
          <div className="flex justify-center mb-4">
            <span className="inline-block bg-[#FF8FAB] border-2 border-[#181818] shadow-[3px_3px_0px_#181818] px-3.5 py-1 rounded-lg font-sticker text-xs font-bold text-[#181818] -rotate-1">
              AI BRAND RECEIPT MACHINE
            </span>
          </div>

          <div className="text-center max-w-xl mx-auto mb-7">
            <h2 className="font-meme text-2xl sm:text-4xl tracking-tight text-[#181818] uppercase text-balance">
              WHO&apos;S GETTING THE RECEIPT TODAY?
            </h2>
            <p className="text-sm sm:text-base text-[#181818]/75 font-medium mt-2">
              Drop any brand name or website URL — we check real public clues and print a surprise
              creative receipt.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="brand-input" className="sr-only">
                Brand name or website URL
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  ref={inputRef}
                  id="brand-input"
                  type="text"
                  value={brandInput}
                  onChange={(e) => onBrandInputChange(e.target.value)}
                  placeholder="Enter brand name or website URL..."
                  disabled={isLoading}
                  maxLength={200}
                  autoComplete="off"
                  aria-invalid={Boolean(validationError)}
                  aria-describedby={validationError ? 'brand-input-error' : 'brand-input-helper'}
                  className={`flex-1 min-w-0 bg-[#FFF9EF] border-[2.5px] rounded-xl px-4 py-3.5 text-base font-medium text-[#181818] placeholder:text-[#181818]/45 focus:outline-none focus:bg-white transition-colors disabled:opacity-60 ${
                    validationError ? 'border-[#F07167]' : 'border-[#181818]'
                  }`}
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-meme tracking-wide text-[#181818] bg-[#FFE45C] hover:bg-[#FF6B35] hover:text-white rounded-xl comic-btn whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>PRINTING...</span>
                    </>
                  ) : (
                    <>
                      <span>LET&apos;S FIND OUT</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={2.6} aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>

              {validationError && (
                <p
                  id="brand-input-error"
                  role="alert"
                  className="mt-2.5 text-sm font-bold text-[#F07167]"
                >
                  {validationError}
                </p>
              )}
            </div>

            {/* Optional 4-field Brand Evidence Drawer */}
            <div>
              <button
                type="button"
                onClick={() => onToggleContextField(!showContextField)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#181818]/75 hover:text-[#FF6B35] transition-colors cursor-pointer"
              >
                {showContextField ? (
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                )}
                <span>
                  Add brand details (optional — unlocks deeper evidence for new startups)
                </span>
              </button>

              {showContextField && (
                <div className="mt-3 p-4 rounded-2xl bg-[#FFF9EF] border-2 border-[#181818] grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="brand-description"
                      className="block font-mono text-[10.5px] font-bold tracking-[0.08em] text-[#181818] uppercase mb-1"
                    >
                      Short Brand Description
                    </label>
                    <input
                      id="brand-description"
                      type="text"
                      maxLength={400}
                      value={details.brandDescription}
                      onChange={(e) =>
                        onDetailsChange({ ...details, brandDescription: e.target.value })
                      }
                      disabled={isLoading}
                      placeholder="e.g. Specialty ginger chai brand in Bengaluru"
                      className="w-full rounded-lg bg-white border-2 border-[#181818] focus:border-[#FF6B35] focus:outline-none px-3.5 py-2.5 text-sm text-[#181818] placeholder:text-[#181818]/40 disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="product-description"
                      className="block font-mono text-[10.5px] font-bold tracking-[0.08em] text-[#181818] uppercase mb-1"
                    >
                      Product or Service
                    </label>
                    <input
                      id="product-description"
                      type="text"
                      maxLength={400}
                      value={details.productDescription}
                      onChange={(e) =>
                        onDetailsChange({ ...details, productDescription: e.target.value })
                      }
                      disabled={isLoading}
                      placeholder="e.g. Small-batch loose-leaf blends & brew kits"
                      className="w-full rounded-lg bg-white border-2 border-[#181818] focus:border-[#FF6B35] focus:outline-none px-3.5 py-2.5 text-sm text-[#181818] placeholder:text-[#181818]/40 disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="target-audience"
                      className="block font-mono text-[10.5px] font-bold tracking-[0.08em] text-[#181818] uppercase mb-1"
                    >
                      Target Audience
                    </label>
                    <input
                      id="target-audience"
                      type="text"
                      maxLength={250}
                      value={details.targetAudience}
                      onChange={(e) =>
                        onDetailsChange({ ...details, targetAudience: e.target.value })
                      }
                      disabled={isLoading}
                      placeholder="e.g. Remote designers, startup founders"
                      className="w-full rounded-lg bg-white border-2 border-[#181818] focus:border-[#FF6B35] focus:outline-none px-3.5 py-2.5 text-sm text-[#181818] placeholder:text-[#181818]/40 disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="extra-material"
                      className="block font-mono text-[10.5px] font-bold tracking-[0.08em] text-[#181818] uppercase mb-1"
                    >
                      Headline / Marketing Copy
                    </label>
                    <input
                      id="extra-material"
                      type="text"
                      maxLength={600}
                      value={details.extraMaterial}
                      onChange={(e) =>
                        onDetailsChange({ ...details, extraMaterial: e.target.value })
                      }
                      disabled={isLoading}
                      placeholder='e.g. Current headline: "Reinventing the future of tea"'
                      className="w-full rounded-lg bg-white border-2 border-[#181818] focus:border-[#FF6B35] focus:outline-none px-3.5 py-2.5 text-sm text-[#181818] placeholder:text-[#181818]/40 disabled:opacity-60"
                    />
                  </div>
                </div>
              )}
            </div>
          </form>

          <p
            id="brand-input-helper"
            className="text-center font-sticker text-sm font-semibold text-[#181818]/75 mt-5"
          >
            Your brand won&apos;t know what hit it.
          </p>

          {/* One-Click Quick-Try Brands */}
          <div className="mt-6 pt-5 border-t-2 border-dashed border-[#181818]/20 flex flex-wrap items-center justify-center gap-2">
            <span className="font-mono text-xs font-bold text-[#181818]/70 mr-1 uppercase">
              Quick Roast:
            </span>
            {SAMPLE_BRANDS.map((brand) => (
              <button
                key={brand}
                type="button"
                disabled={isLoading}
                onClick={() => onSubmit(brand)}
                className="px-3 py-1.5 text-xs font-bold text-[#181818] bg-[#FFF9EF] hover:bg-[#FFE45C] border-2 border-[#181818] shadow-[2px_2px_0px_#181818] active:translate-y-[1px] rounded-lg transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                {brand}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
