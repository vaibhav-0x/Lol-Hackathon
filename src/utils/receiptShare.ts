import { toPng } from 'html-to-image';
import {
  RECEIPT_TEMPLATES,
  type AnalysisType,
  type BrandReceiptData,
  type ConfidenceLevel,
  type ReceiptTemplateId,
} from '../types/receipt';

interface CompactSharePayloadV2 {
  v: 2;
  tpl: ReceiptTemplateId;
  b: string;
  at: 'V' | 'B' | 'I';
  cf: 'H' | 'M' | 'I';
  p: string;
  c: string;
  g: string;
  rf?: {
    ti: string;
    ob: string;
    ev: string;
    so: string;
    bi: string;
    re: string;
    ex: string;
    cf: 'H' | 'M' | 'I';
  };
  op: string[];
  ad: string;
  ra: string;
  fv: string;
  uc: string;
  jm: string;
  sr: string[];
  d: string;
  n?: string;
}

const VALID_TEMPLATES = new Set<string>(RECEIPT_TEMPLATES.map((t) => t.id));

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(input: string): string {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + '='.repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function slugifyBrandName(brandName: string): string {
  const slug = brandName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  return slug || 'brand';
}

function encodeAnalysisType(at: AnalysisType): 'V' | 'B' | 'I' {
  if (at === 'VERIFIED INSIGHTS') return 'V';
  if (at === 'INSUFFICIENT EVIDENCE') return 'I';
  return 'B';
}

function decodeAnalysisType(code: unknown): AnalysisType {
  if (code === 'V') return 'VERIFIED INSIGHTS';
  if (code === 'I') return 'INSUFFICIENT EVIDENCE';
  return 'VIBE RECEIPT';
}

function encodeConfidence(cf: ConfidenceLevel): 'H' | 'M' | 'I' {
  if (cf === 'High') return 'H';
  if (cf === 'Medium') return 'M';
  return 'I';
}

function decodeConfidence(code: unknown): ConfidenceLevel {
  if (code === 'H') return 'High';
  if (code === 'M') return 'Medium';
  return 'Insufficient Evidence';
}

export function buildShareableReceiptUrl(
  receipt: BrandReceiptData,
  templateId: ReceiptTemplateId = 'cafe'
): string {
  const firstFlag = receipt.red_flags[0];
  const payload: CompactSharePayloadV2 = {
    v: 2,
    tpl: templateId,
    b: receipt.brand_name.slice(0, 60),
    at: encodeAnalysisType(receipt.analysis_type),
    cf: encodeConfidence(receipt.confidence),
    p: receipt.brand_personality.slice(0, 200),
    c: receipt.brand_claim.slice(0, 180),
    g: receipt.green_flag.slice(0, 200),
    ...(firstFlag
      ? {
          rf: {
            ti: firstFlag.title.slice(0, 100),
            ob: firstFlag.observation.slice(0, 220),
            ev: firstFlag.evidence.slice(0, 180),
            so: firstFlag.source.slice(0, 100),
            bi: firstFlag.business_impact.slice(0, 180),
            re: firstFlag.recommendation.slice(0, 200),
            ex: firstFlag.example_improvement.slice(0, 180),
            cf: encodeConfidence(firstFlag.confidence),
          },
        }
      : {}),
    op: receipt.opportunities.slice(0, 2).map((s) => s.slice(0, 160)),
    ad: receipt.advertising_opportunity.slice(0, 200),
    ra: receipt.recommended_action.slice(0, 200),
    fv: receipt.final_verdict.slice(0, 140),
    uc: receipt.unexpected_charge.slice(0, 120),
    jm: receipt.jammie_message.slice(0, 140),
    sr: receipt.sources_reviewed.slice(0, 3).map((s) => s.slice(0, 80)),
    d: receipt.generated_date.slice(0, 28),
    n: receipt.receipt_number?.slice(0, 16),
  };

  const encoded = toBase64Url(JSON.stringify(payload));
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('r', encoded);
  return url.toString();
}

function cleanStr(val: unknown, maxLen: number): string {
  return typeof val === 'string' ? val.trim().slice(0, maxLen) : '';
}

export function readSharedReceiptFromUrl(): {
  receipt: BrandReceiptData;
  templateId: ReceiptTemplateId;
} | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get('r');
    if (!encoded || encoded.length > 6000) return null;
    const json = fromBase64Url(encoded);
    const parsed = JSON.parse(json) as Record<string, unknown>;

    // Handle Brand Receipt 2.0 shared links
    if (parsed.v === 2) {
      const p = parsed as Partial<CompactSharePayloadV2>;
      const brand_name = cleanStr(p.b, 60);
      const brand_personality = cleanStr(p.p, 240);
      const brand_claim = cleanStr(p.c, 220);
      const green_flag = cleanStr(p.g, 240);
      const final_verdict = cleanStr(p.fv, 180);
      if (!brand_name || !brand_personality || !brand_claim || !green_flag || !final_verdict) {
        return null;
      }

      const tplRaw = typeof p.tpl === 'string' && VALID_TEMPLATES.has(p.tpl) ? (p.tpl as ReceiptTemplateId) : 'cafe';
      const red_flags =
        p.rf && cleanStr(p.rf.ti, 120) && cleanStr(p.rf.ob, 260)
          ? [
              {
                title: cleanStr(p.rf.ti, 120),
                observation: cleanStr(p.rf.ob, 260),
                evidence: cleanStr(p.rf.ev, 220) || cleanStr(p.rf.ob, 220),
                source: cleanStr(p.rf.so, 120) || 'Shared Brand Receipt analysis',
                business_impact: cleanStr(p.rf.bi, 220) || 'Improves brand clarity and visitor trust.',
                recommendation: cleanStr(p.rf.re, 240) || 'Clarify your value proposition.',
                example_improvement: cleanStr(p.rf.ex, 220) || 'State your core benefit clearly in the headline.',
                confidence: decodeConfidence(p.rf.cf),
              },
            ]
          : [];

      const opportunities = Array.isArray(p.op)
        ? p.op.map((x) => cleanStr(x, 200)).filter(Boolean)
        : [];
      const sources_reviewed = Array.isArray(p.sr)
        ? p.sr.map((x) => cleanStr(x, 100)).filter(Boolean)
        : ['Shared Brand Receipt'];

      return {
        templateId: tplRaw,
        receipt: {
          brand_name,
          analysis_type: decodeAnalysisType(p.at),
          confidence: decodeConfidence(p.cf),
          sources_reviewed,
          brand_personality,
          brand_claim,
          green_flag,
          red_flags,
          opportunities: opportunities.length ? opportunities : ['Test clearer value-led ad creative.'],
          advertising_opportunity:
            cleanStr(p.ad, 240) || 'Turn your clearest brand strength into a punchy ad hook.',
          recommended_action:
            cleanStr(p.ra, 240) || 'Refine your core brand message and test it with your audience.',
          final_verdict,
          unexpected_charge: cleanStr(p.uc, 140) || 'Distinct brand energy — Priceless',
          jammie_message: cleanStr(p.jm, 160) || 'Made with Jammie.',
          generated_date: cleanStr(p.d, 30) || 'SHARED RECEIPT',
          receipt_number: cleanStr(p.n, 16) || 'JM-SHARE',
          is_demo: false,
          sources: [],
        },
      };
    }

    // Backward-compatible v1 shared links
    const brand_name = cleanStr(parsed.b, 60);
    const brand_personality = cleanStr(parsed.p, 240);
    const brand_claim = cleanStr(parsed.c, 220);
    const green_flag = cleanStr(parsed.g, 220);
    const final_verdict = cleanStr(parsed.v, 160);
    if (!brand_name || !brand_personality || !brand_claim || !green_flag || !final_verdict) {
      return null;
    }

    return {
      templateId: 'cafe',
      receipt: {
        brand_name,
        analysis_type: parsed.t === 'V' ? 'VERIFIED INSIGHTS' : 'VIBE RECEIPT',
        confidence: 'Medium',
        sources_reviewed: ['Shared Brand Receipt'],
        brand_personality,
        brand_claim,
        green_flag,
        red_flags: [],
        opportunities: ['Explore sharper benefit-led advertising creative.'],
        advertising_opportunity: 'Pair your core brand personality with clearer everyday customer value.',
        recommended_action: 'Test a punchy benefit-first headline in your next campaign.',
        final_verdict,
        unexpected_charge: cleanStr(parsed.u, 140) || 'Distinct brand energy — Priceless',
        jammie_message: cleanStr(parsed.j, 160) || 'Made with Jammie.',
        generated_date: cleanStr(parsed.d, 30) || 'SHARED RECEIPT',
        receipt_number: cleanStr(parsed.n, 16) || 'JM-SHARE',
        is_demo: false,
        sources: [],
      },
    };
  } catch {
    return null;
  }
}

/**
 * Fallback Canvas renderer if html-to-image encounters cross-origin font CSS restrictions.
 */
function renderFallbackCanvasDataUrl(receipt: BrandReceiptData): string {
  const scale = 2;
  const width = 460;
  const padX = 34;
  const cardX = 24;
  const cardW = width - cardX * 2;
  const innerW = cardW - padX * 2;

  const measureCanvas = document.createElement('canvas');
  const mctx = measureCanvas.getContext('2d')!;
  const wrapLines = (text: string, font: string, maxW: number): string[] => {
    mctx.font = font;
    const words = text.split(/\s+/);
    const lines: string[] = [];
    let current = '';
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (mctx.measureText(test).width > maxW && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  };

  const bodyFont = '400 13px "Space Mono", ui-monospace, monospace';
  const boldFont = '700 12px "Space Mono", ui-monospace, monospace';
  const verdictFont = '700 14px "Space Mono", ui-monospace, monospace';
  const primaryIssue = receipt.red_flags[0];

  const sections = [
    { label: '01. BRAND PERSONALITY', text: receipt.brand_personality, color: '#202020' },
    { label: '02. THE BRAND CLAIM', text: receipt.brand_claim, color: '#202020' },
    { label: '03. GREEN FLAG ✓', text: receipt.green_flag, color: '#3F8061' },
    {
      label: primaryIssue ? '04. OBSERVED ISSUE !' : '04. OPPORTUNITY',
      text: primaryIssue ? `${primaryIssue.title} ${primaryIssue.observation}` : receipt.advertising_opportunity,
      color: primaryIssue ? '#C65A48' : '#FF6B35',
    },
    { label: '05. UNEXPECTED CHARGE', text: receipt.unexpected_charge, color: '#FF6B35' },
  ];

  const wrappedSections = sections.map((s) => ({ ...s, lines: wrapLines(s.text, bodyFont, innerW) }));
  const verdictLines = wrapLines(receipt.final_verdict, verdictFont, innerW);

  let contentH = 195;
  for (const s of wrappedSections) contentH += 22 + s.lines.length * 19 + 16;
  contentH += 44 + verdictLines.length * 21 + 110;

  const height = contentH + 48;
  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(scale, scale);

  ctx.fillStyle = '#FFF9EF';
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#FFFCF5';
  ctx.fillRect(cardX, 24, cardW, height - 48);
  ctx.strokeStyle = '#181818';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(cardX, 24, cardW, height - 48);

  let y = 62;
  const centerX = width / 2;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FF6B35';
  ctx.font = boldFont;
  ctx.fillText('BRANDLOL BY JAMMIE', centerX, y);
  y += 24;
  ctx.fillStyle = '#181818';
  ctx.font = '700 20px "Space Grotesk", sans-serif';
  ctx.fillText('BRAND RECEIPT', centerX, y);
  y += 28;

  ctx.textAlign = 'left';
  ctx.font = boldFont;
  ctx.fillStyle = '#181818';
  ctx.fillText(`BRAND: ${receipt.brand_name.toUpperCase()}`, cardX + padX, y);
  y += 28;

  for (const s of wrappedSections) {
    ctx.font = boldFont;
    ctx.fillStyle = s.color;
    ctx.fillText(s.label, cardX + padX, y);
    y += 20;
    ctx.font = bodyFont;
    ctx.fillStyle = '#181818';
    for (const line of s.lines) {
      ctx.fillText(line, cardX + padX, y);
      y += 19;
    }
    y += 12;
  }

  y += 10;
  ctx.font = boldFont;
  ctx.fillStyle = '#FF6B35';
  ctx.fillText('YOUR FINAL VERDICT', cardX + padX, y);
  y += 22;
  ctx.font = verdictFont;
  ctx.fillStyle = '#181818';
  for (const line of verdictLines) {
    ctx.fillText(line, cardX + padX, y);
    y += 21;
  }

  y += 26;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FF6B35';
  ctx.font = boldFont;
  ctx.fillText('BRANDLOL BY JAMMIE · jammie.ai', centerX, y);

  return canvas.toDataURL('image/png');
}

export async function generateReceiptPngDataUrl(
  element: HTMLElement,
  receipt: BrandReceiptData
): Promise<string> {
  if ('fonts' in document) {
    await document.fonts.ready;
  }
  try {
    const dataUrl = await toPng(element, {
      cacheBust: false,
      pixelRatio: 3,
      backgroundColor: '#FFF9EF',
      style: {
        margin: '0',
      },
    });
    if (dataUrl && dataUrl.startsWith('data:image/png')) {
      return dataUrl;
    }
    return renderFallbackCanvasDataUrl(receipt);
  } catch {
    return renderFallbackCanvasDataUrl(receipt);
  }
}

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, base64] = dataUrl.split(',');
  const mimeMatch = header.match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/png';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

export async function downloadReceiptAsPng(
  element: HTMLElement,
  receipt: BrandReceiptData,
  templateId: ReceiptTemplateId = 'cafe'
): Promise<string> {
  const dataUrl = await generateReceiptPngDataUrl(element, receipt);
  const filename = `brandlol-receipt-${slugifyBrandName(receipt.brand_name)}-${templateId}.png`;
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return filename;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export type ShareOutcome =
  | { kind: 'shared-image'; message: string }
  | { kind: 'shared-link'; message: string }
  | { kind: 'copied-link'; message: string; shareUrl: string }
  | { kind: 'cancelled'; message: string }
  | { kind: 'fallback-download'; message: string };

export async function shareReceipt(
  element: HTMLElement,
  receipt: BrandReceiptData,
  templateId: ReceiptTemplateId = 'cafe'
): Promise<ShareOutcome> {
  const shareUrl = buildShareableReceiptUrl(receipt, templateId);
  const shareTitle = `${receipt.brand_name} — Brand Receipt by Jammie`;
  const shareText = `Here is ${receipt.brand_name}'s Brand Receipt: "${receipt.final_verdict}" — Made with Jammie`;

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const dataUrl = await generateReceiptPngDataUrl(element, receipt);
      const blob = dataUrlToBlob(dataUrl);
      const filename = `brand-receipt-${slugifyBrandName(receipt.brand_name)}-${templateId}.png`;
      const file = new File([blob], filename, { type: 'image/png' });

      if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          files: [file],
        });
        return { kind: 'shared-image', message: 'Receipt image shared!' };
      }

      await navigator.share({
        title: shareTitle,
        text: shareText,
        url: shareUrl,
      });
      return { kind: 'shared-link', message: 'Receipt link shared!' };
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        return { kind: 'cancelled', message: 'Share cancelled.' };
      }
    }
  }

  const copied = await copyTextToClipboard(shareUrl);
  if (copied) {
    return {
      kind: 'copied-link',
      message: 'Native sharing is unavailable here — shareable receipt link copied to your clipboard!',
      shareUrl,
    };
  }

  await downloadReceiptAsPng(element, receipt, templateId);
  return {
    kind: 'fallback-download',
    message: 'Sharing is unavailable in this browser — your receipt PNG was downloaded instead.',
  };
}
