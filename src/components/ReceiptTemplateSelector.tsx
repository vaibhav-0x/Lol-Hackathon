import { Check, X } from 'lucide-react';
import { RECEIPT_TEMPLATES, type ReceiptTemplateId } from '../types/receipt';
import {
  AirplaneCloudsSvg,
  CafeCoffeeCroissantSvg,
  DoctorCartoonSvg,
  FortuneCrystalBallSvg,
  MoviePopcornReelSvg,
  NewspaperPressSvg,
  ShoppingBagsSvg,
  WeddingRingsFlowersSvg,
} from './templates/CartoonIllustrations';

interface ReceiptTemplateSelectorProps {
  isOpen: boolean;
  activeTemplate: ReceiptTemplateId;
  onSelect: (id: ReceiptTemplateId) => void;
  onClose: () => void;
}

function TemplateMiniArtwork({ id }: { id: ReceiptTemplateId }) {
  switch (id) {
    case 'cafe':
      return <CafeCoffeeCroissantSvg className="w-16 h-11" animated={false} />;
    case 'wedding':
      return <WeddingRingsFlowersSvg className="w-16 h-11" animated={false} />;
    case 'doctor':
      return <DoctorCartoonSvg className="w-14 h-12" animated={false} />;
    case 'movie':
      return <MoviePopcornReelSvg className="w-16 h-11" animated={false} />;
    case 'boarding':
      return <AirplaneCloudsSvg className="w-20 h-10" animated={false} />;
    case 'newspaper':
      return <NewspaperPressSvg className="w-16 h-11" animated={false} />;
    case 'invoice':
      return <ShoppingBagsSvg className="w-14 h-11" animated={false} />;
    case 'fortune':
      return <FortuneCrystalBallSvg className="w-16 h-12" animated={false} />;
  }
}

export function ReceiptTemplateSelector({
  isOpen,
  activeTemplate,
  onSelect,
  onClose,
}: ReceiptTemplateSelectorProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="template-gallery-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181818]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#FFF9EF] rounded-3xl p-5 sm:p-7 comic-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-[#181818]">
          <div>
            <span className="inline-block bg-[#FFE45C] border-2 border-[#181818] px-2.5 py-0.5 rounded-md font-mono text-[10px] font-bold tracking-[0.14em] text-[#181818] uppercase">
              8 CREATIVE FORMATS
            </span>
            <h3 id="template-gallery-title" className="font-meme text-2xl sm:text-3xl text-[#181818] uppercase mt-1.5">
              CHOOSE YOUR RECEIPT DESIGN
            </h3>
            <p className="text-sm text-[#181818]/75 font-medium mt-1">
              Swap designs instantly — your AI brand insights stay intact with zero waiting.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close template gallery"
            className="w-10 h-10 inline-flex items-center justify-center rounded-xl border-2 border-[#181818] bg-white text-[#181818] hover:bg-[#FF8FAB] shadow-[3px_3px_0px_#181818] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 pt-5">
          {RECEIPT_TEMPLATES.map((tpl) => {
            const selected = tpl.id === activeTemplate;
            const isDark = tpl.id === 'movie' || tpl.id === 'fortune';
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => {
                  onSelect(tpl.id);
                  onClose();
                }}
                className={`text-left rounded-xl p-3.5 border-2 border-[#181818] transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  selected
                    ? 'shadow-[5px_5px_0px_#FF6B35] -translate-y-0.5 ring-2 ring-[#FF6B35]'
                    : 'shadow-[3px_3px_0px_#181818] hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#181818]'
                }`}
                style={{ backgroundColor: tpl.accentBg }}
              >
                <div className="flex items-start justify-between gap-2">
                  <TemplateMiniArtwork id={tpl.id} />
                  {selected && (
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#FFE45C] border-2 border-[#181818] text-[#181818] shrink-0">
                      <Check className="w-3.5 h-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                  )}
                </div>

                <div>
                  <p
                    className={`font-display text-sm font-bold leading-snug ${
                      isDark ? 'text-[#FFF9EF]' : 'text-[#181818]'
                    }`}
                  >
                    {tpl.name}
                  </p>
                  <p
                    className={`text-[11.5px] mt-0.5 leading-snug ${
                      isDark ? 'text-[#FFF9EF]/80' : 'text-[#181818]/70'
                    }`}
                  >
                    {tpl.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
