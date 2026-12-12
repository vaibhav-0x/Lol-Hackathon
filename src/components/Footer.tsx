import { BrandLolLaughIcon } from './MemeIllustrations';
import { OFFICIAL_JAMMIE_URL } from '../types/receipt';

interface FooterProps {
  onCreateReceipt: () => void;
}

export function Footer({ onCreateReceipt }: FooterProps) {
  const scrollToSection = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t-[2.5px] border-[#181818] bg-white py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-10 border-b-2 border-dashed border-[#181818]/20">
          {/* Left Brand Block */}
          <div className="space-y-2.5 max-w-xs">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('top');
              }}
              className="inline-flex items-center gap-2.5"
            >
              <BrandLolLaughIcon className="w-8 h-8 shrink-0" />
              <span className="font-meme text-xl tracking-tight text-[#181818]">
                BRAND<span className="text-[#FF6B35]">LOL</span>
              </span>
              <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#181818]/70 uppercase">
                BY JAMMIE
              </span>
            </a>
            <p className="text-sm font-medium text-[#181818]/75 leading-relaxed">
              Your Brand, Exposed (With Love!). Making brand discovery and better ads a lot more
              fun.
            </p>
          </div>

          {/* Right Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-bold text-[#181818]"
          >
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('top');
              }}
              className="hover:text-[#FF6B35] transition-colors whitespace-nowrap"
            >
              Home
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('how-it-works');
              }}
              className="hover:text-[#FF6B35] transition-colors whitespace-nowrap"
            >
              How It Works
            </a>
            <a
              href="#meme-lab"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('meme-lab');
              }}
              className="hover:text-[#FF6B35] transition-colors whitespace-nowrap"
            >
              Meme Lab
            </a>
            <button
              type="button"
              onClick={onCreateReceipt}
              className="hover:text-[#FF6B35] transition-colors whitespace-nowrap cursor-pointer"
            >
              Create Receipt
            </button>
            <a
              href={OFFICIAL_JAMMIE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF6B35] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              Visit Jammie.ai →
            </a>
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-medium text-[#181818]/70">
          <p>Made with curiosity, meme energy, and genuine marketing advice.</p>
          <p className="font-mono font-bold text-[#181818]">© 2026 BRANDLOL by JAMMIE.</p>
        </div>
      </div>
    </footer>
  );
}
