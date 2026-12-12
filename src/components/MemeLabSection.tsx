import { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { ArrowRight, Check, Download } from 'lucide-react';
import {
  Meme15ButtonsSvg,
  MemeCoolMascotSvg,
  MemeHiddenTrophySvg,
  MemeLaptop2020Svg,
} from './MemeIllustrations';

interface MemeLabSectionProps {
  onRoastMyBrand: () => void;
}

const MEME_CARDS = [
  {
    id: 'welcome-2020',
    tag: 'WEBSITE CHECK',
    tagBg: 'bg-[#FFE45C]',
    cardBg: 'bg-[#FFF9EF]',
    speech: '"We are disrupting the future!"',
    caption:
      'When your brand says it is innovative but the website still says Welcome 2020.',
    sticker: 'REAL TALK',
    illustration: MemeLaptop2020Svg,
  },
  {
    id: '15-buttons',
    tag: 'UX CHAOS',
    tagBg: 'bg-[#FF8FAB]',
    cardBg: 'bg-[#FFF9EF]',
    speech: '"Click here! No, here! Or maybe here?"',
    caption: 'When your homepage has 15 buttons but nobody knows where to click.',
    sticker: 'SEND HELP',
    illustration: Meme15ButtonsSvg,
  },
  {
    id: 'hidden-trophy',
    tag: 'AD REALITY',
    tagBg: 'bg-[#8BD3F5]',
    cardBg: 'bg-[#FFF9EF]',
    speech: '"Trust us, it is good."',
    caption: "When your product is amazing but your advertisement doesn't explain why.",
    sticker: 'PLOT TWIST',
    illustration: MemeHiddenTrophySvg,
  },
  {
    id: 'found-personality',
    tag: 'GLOW UP',
    tagBg: 'bg-[#C8B6FF]',
    cardBg: 'bg-[#FFF9EF]',
    speech: '"Oh wait, people actually love us now."',
    caption: 'When your brand finally discovers its personality.',
    sticker: 'MAIN CHARACTER',
    illustration: MemeCoolMascotSvg,
  },
];

function MemeCard({
  card,
  onRoastMyBrand,
}: {
  card: (typeof MEME_CARDS)[number];
  onRoastMyBrand: () => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [saved, setSaved] = useState(false);
  const Illustration = card.illustration;

  const handleSaveMeme = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: false,
        pixelRatio: 2.5,
        backgroundColor: '#FFFFFF',
      });
      const link = document.createElement('a');
      link.download = `brandlol-meme-${card.id}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2400);
    } catch {
      // ignore export errors silently
    }
  };

  return (
    <div className="flex flex-col bg-white rounded-2xl comic-card overflow-hidden hover:-translate-y-1 transition-transform duration-200">
      {/* Capturable Shareable Meme Frame */}
      <div ref={cardRef} className="p-5 sm:p-6 bg-white flex-1 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-block ${card.tagBg} border-2 border-[#181818] px-2.5 py-0.5 rounded-md font-mono text-[10px] font-bold tracking-[0.1em] text-[#181818] uppercase`}
          >
            {card.tag}
          </span>
          <span className="font-sticker text-[11px] font-bold text-[#FF6B35] uppercase">
            {card.sticker}
          </span>
        </div>

        {/* Comic Speech Bubble + Cartoon Character */}
        <div className={`${card.cardBg} border-2 border-[#181818] rounded-xl p-4 flex flex-col items-center gap-3`}>
          <div className="relative bg-white border-2 border-[#181818] rounded-xl px-3.5 py-1.5 text-center shadow-[2px_2px_0px_#181818]">
            <p className="font-sticker text-xs font-bold text-[#181818]">{card.speech}</p>
          </div>
          <Illustration className="w-32 h-24" />
        </div>

        {/* Meme Caption */}
        <p className="font-display text-base sm:text-lg font-bold text-[#181818] leading-snug">
          {card.caption}
        </p>

        <div className="pt-2 border-t-2 border-dashed border-[#181818]/15 flex items-center justify-between font-mono text-[10px] font-bold text-[#181818]/65">
          <span>BRANDLOL BY JAMMIE</span>
          <span>FICTIONAL MEME</span>
        </div>
      </div>

      {/* Share / Action Strip */}
      <div className="px-5 py-3 bg-[#FFF9EF] border-t-2 border-[#181818] flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleSaveMeme}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#181818] hover:text-[#FF6B35] transition-colors cursor-pointer"
        >
          {saved ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#68B984]" aria-hidden="true" />
              <span>Saved PNG!</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Save Meme PNG</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onRoastMyBrand}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#FF6B35] hover:underline underline-offset-2 cursor-pointer"
        >
          <span>Check my brand</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function MemeLabSection({ onRoastMyBrand }: MemeLabSectionProps) {
  return (
    <section id="meme-lab" className="py-16 sm:py-24 scroll-mt-16 border-t-[2.5px] border-[#181818]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block bg-[#C8B6FF] border-2 border-[#181818] shadow-[3px_3px_0px_#181818] px-3 py-1 rounded-lg font-mono text-[11px] font-bold tracking-[0.12em] text-[#181818] uppercase">
              ILLUSTRATIVE FICTIONAL MEMES
            </span>
            <h2 className="font-meme text-3xl sm:text-5xl tracking-tight text-[#181818] uppercase leading-none">
              THE MEME LAB
            </h2>
            <p className="text-base sm:text-lg text-[#181818]/75 font-medium">
              Where brands become internet content. Save a meme or see if your own brand survives
              the receipt test.
            </p>
          </div>

          <button
            type="button"
            onClick={onRoastMyBrand}
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 text-sm font-meme tracking-wide text-[#181818] bg-[#FFE45C] hover:bg-[#FF6B35] hover:text-white rounded-xl comic-btn whitespace-nowrap cursor-pointer"
          >
            <span>ROAST MY BRAND</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MEME_CARDS.map((card) => (
            <MemeCard key={card.id} card={card} onRoastMyBrand={onRoastMyBrand} />
          ))}
        </div>
      </div>
    </section>
  );
}
