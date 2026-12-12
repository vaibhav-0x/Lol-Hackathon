import React from 'react';
import type { BrandReceiptData, ReceiptTemplateId } from '../types/receipt';
import { CafeReceipt } from './templates/CafeReceipt';
import { WeddingReceipt } from './templates/WeddingReceipt';
import { DoctorReceipt } from './templates/DoctorReceipt';
import { MovieTicket } from './templates/MovieTicket';
import { BoardingPass } from './templates/BoardingPass';
import { NewspaperReceipt } from './templates/NewspaperReceipt';
import { ShoppingInvoice } from './templates/ShoppingInvoice';
import { FortuneCard } from './templates/FortuneCard';
import {
  InteractiveSticker,
  type ReceiptRenderMode,
} from './templates/ReceiptMotionPrimitives';

const MEME_CAPTIONS = [
  { text: 'THE BRAND HAS ENTERED THE CHAT.', bg: 'bg-[#FFE45C]' },
  { text: 'CEO OF BIG BRAND ENERGY.', bg: 'bg-[#8BD3F5]' },
  { text: 'MARKETING NEEDS A LITTLE CHARACTER DEVELOPMENT.', bg: 'bg-[#FF8FAB]' },
  { text: 'PLOT TWIST: YOUR BRAND HAS POTENTIAL.', bg: 'bg-[#68B984]' },
  { text: 'THIS RECEIPT DID NOT COME TO PLAY.', bg: 'bg-[#C8B6FF]' },
];

function pickMemeCaption(receipt: BrandReceiptData, templateId: ReceiptTemplateId) {
  if (receipt.red_flags.length > 0 && (templateId === 'doctor' || templateId === 'newspaper')) {
    return MEME_CAPTIONS[2];
  }
  const seed = `${receipt.brand_name}-${templateId}`
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return MEME_CAPTIONS[seed % MEME_CAPTIONS.length];
}

interface ReceiptTemplateRendererProps {
  receipt: BrandReceiptData;
  templateId: ReceiptTemplateId;
  mode?: ReceiptRenderMode;
  verdictRevealed?: boolean;
  onRevealVerdict?: () => void;
  exportRef?: React.RefObject<HTMLDivElement | null>;
}

export function ReceiptTemplateRenderer({
  receipt,
  templateId,
  mode = 'animated',
  verdictRevealed = true,
  onRevealVerdict,
  exportRef,
}: ReceiptTemplateRendererProps) {
  const memeSticker = pickMemeCaption(receipt, templateId);
  const sharedProps = {
    receipt,
    mode,
    verdictRevealed: mode === 'static' ? true : verdictRevealed,
    onRevealVerdict: mode === 'static' ? undefined : onRevealVerdict,
  };

  const renderTemplate = () => {
    switch (templateId) {
      case 'wedding':
        return <WeddingReceipt {...sharedProps} />;
      case 'doctor':
        return <DoctorReceipt {...sharedProps} />;
      case 'movie':
        return <MovieTicket {...sharedProps} />;
      case 'boarding':
        return <BoardingPass {...sharedProps} />;
      case 'newspaper':
        return <NewspaperReceipt {...sharedProps} />;
      case 'invoice':
        return <ShoppingInvoice {...sharedProps} />;
      case 'fortune':
        return <FortuneCard {...sharedProps} />;
      case 'cafe':
      default:
        return <CafeReceipt {...sharedProps} />;
    }
  };

  return (
    <div
      ref={exportRef}
      className={`inline-flex flex-col items-center w-full max-w-[484px] p-3 sm:p-5 bg-[#FFF9EF] ${
        mode === 'static' ? 'receipt-capture-static' : ''
      }`}
    >
      {/* Meme Caption Sticker */}
      <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
        <InteractiveSticker
          mode={mode}
          delay={0.12}
          rotate={-1.5}
          className={`${memeSticker.bg} border-2 border-[#181818] shadow-[3px_3px_0px_#181818] px-3 py-1 rounded-lg font-sticker text-[11px] font-bold tracking-[0.04em] text-[#181818] text-center`}
        >
          {memeSticker.text}
        </InteractiveSticker>
      </div>

      {renderTemplate()}

      {/* BrandLOL by Jammie Signature Strip (included in PNG downloads) */}
      <p className="mt-3 font-mono text-[10px] font-bold tracking-[0.16em] text-[#181818]/75 uppercase">
        BRANDLOL BY JAMMIE · YOUR BRAND, EXPOSED (WITH LOVE!)
      </p>
    </div>
  );
}
