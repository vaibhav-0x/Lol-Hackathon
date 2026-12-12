import { ArrowRight } from 'lucide-react';
import { getConfiguredJammieUrl } from '../types/receipt';

interface JammiePromoSectionProps {
  onMakeAnotherReceipt: () => void;
}

export function JammiePromoSection({ onMakeAnotherReceipt }: JammiePromoSectionProps) {
  const jammieUrl = getConfiguredJammieUrl();

  return (
    <section id="about-jammie" className="py-12 sm:py-20 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#181818] text-[#FFF9EF] rounded-3xl px-6 py-14 sm:px-12 sm:py-20 border-[3px] border-[#181818] shadow-[10px_10px_0px_#FFE45C] relative overflow-hidden">
          <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">
            <span className="inline-block bg-[#FFE45C] text-[#181818] border-2 border-[#181818] px-3.5 py-1 rounded-lg font-mono text-xs font-bold tracking-[0.14em] uppercase -rotate-1">
              POWERED BY JAMMIE
            </span>

            <h2 className="font-meme text-3xl sm:text-5xl tracking-tight leading-[1.08] uppercase text-balance">
              YOUR BRAND HAS PERSONALITY.
              <span className="block text-[#FFE45C] mt-2">
                DOES YOUR ADVERTISING SHOW IT?
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[#FFF9EF]/80 font-medium leading-relaxed max-w-xl mx-auto">
              Jammie helps brands create engaging advertising, social content, and storefront
              improvements that actually connect with their audience.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href={jammieUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-sm sm:text-base font-meme tracking-wide text-white bg-[#FF6B35] hover:bg-[#e85a27] border-2 border-white shadow-[4px_4px_0px_#FFE45C] hover:-translate-y-0.5 rounded-xl transition-all whitespace-nowrap"
              >
                <span>DISCOVER JAMMIE</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2.6} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onMakeAnotherReceipt}
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 text-sm sm:text-base font-bold tracking-[0.03em] text-[#181818] bg-[#FFE45C] hover:bg-white border-2 border-[#181818] shadow-[4px_4px_0px_#FF6B35] hover:-translate-y-0.5 rounded-xl transition-all whitespace-nowrap cursor-pointer"
              >
                ROAST ANOTHER BRAND
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
