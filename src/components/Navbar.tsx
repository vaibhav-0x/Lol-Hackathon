import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLolLaughIcon } from './MemeIllustrations';

interface NavbarProps {
  onCreateReceipt: () => void;
}

export function Navbar({ onCreateReceipt }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCreateClick = () => {
    setMobileOpen(false);
    onCreateReceipt();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-[2.5px] border-[#181818]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-6">
        {/* Left: BRANDLOL logo + cartoon laughing icon + BY JAMMIE */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('top');
          }}
          className="inline-flex items-center gap-2.5 text-[#181818] whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B35] rounded-md"
        >
          <BrandLolLaughIcon className="w-9 h-9 group-hover:rotate-12 transition-transform duration-200 shrink-0" />
          <span className="flex items-baseline gap-2">
            <span className="font-meme text-xl sm:text-2xl tracking-tight text-[#181818]">
              BRAND<span className="text-[#FF6B35]">LOL</span>
            </span>
            <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#181818]/75 uppercase">
              BY JAMMIE
            </span>
          </span>
        </a>

        {/* Center/Right Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-bold text-[#181818]"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('top');
            }}
            className="hover:text-[#FF6B35] hover:underline decoration-2 underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Home
          </a>
          <a
            href="#how-it-works"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('how-it-works');
            }}
            className="hover:text-[#FF6B35] hover:underline decoration-2 underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            How It Works
          </a>
          <a
            href="#meme-lab"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('meme-lab');
            }}
            className="hover:text-[#FF6B35] hover:underline decoration-2 underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Meme Lab
          </a>
          <a
            href="#about-brandlol"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('about-brandlol');
            }}
            className="hover:text-[#FF6B35] hover:underline decoration-2 underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            About
          </a>
        </nav>

        {/* Right Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCreateClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-bold text-[#181818] bg-[#FFE45C] hover:bg-[#FF6B35] hover:text-white rounded-xl comic-btn whitespace-nowrap shrink-0 cursor-pointer"
          >
            Create Receipt
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border-2 border-[#181818] bg-[#FFE45C] text-[#181818] shadow-[3px_3px_0px_#181818] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t-2 border-[#181818] bg-[#FFF9EF] px-4 py-4 space-y-2">
          {[
            { label: 'Home', id: 'top' },
            { label: 'How It Works', id: 'how-it-works' },
            { label: 'Meme Lab', id: 'meme-lab' },
            { label: 'About', id: 'about-brandlol' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="block w-full text-left px-3.5 py-2.5 text-sm font-bold text-[#181818] hover:bg-[#FFE45C] rounded-lg transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleCreateClick}
              className="w-full py-3 px-4 text-sm font-bold text-white bg-[#FF6B35] rounded-xl comic-btn cursor-pointer"
            >
              Create Receipt
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
