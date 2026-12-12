export type AnalysisType = 'VERIFIED INSIGHTS' | 'VIBE RECEIPT' | 'INSUFFICIENT EVIDENCE';

export type ConfidenceLevel = 'High' | 'Medium' | 'Insufficient Evidence';

export type ReceiptTemplateId =
  | 'cafe'
  | 'wedding'
  | 'doctor'
  | 'movie'
  | 'boarding'
  | 'newspaper'
  | 'invoice'
  | 'fortune';

export interface GroundingSource {
  title: string;
  url: string;
}

export interface EvidenceRedFlag {
  title: string;
  observation: string;
  evidence: string;
  source: string;
  business_impact: string;
  recommendation: string;
  example_improvement: string;
  confidence: ConfidenceLevel;
}

export interface BrandReceiptData {
  brand_name: string;
  analysis_type: AnalysisType;
  sources_reviewed: string[];
  brand_personality: string;
  brand_claim: string;
  green_flag: string;
  red_flags: EvidenceRedFlag[];
  opportunities: string[];
  advertising_opportunity: string;
  recommended_action: string;
  confidence: ConfidenceLevel;
  final_verdict: string;
  // Creative receipt extras
  unexpected_charge: string;
  jammie_message: string;
  limitations_note?: string;
  generated_date: string;
  receipt_number?: string;
  is_demo?: boolean;
  sources?: GroundingSource[];
  // Backward-compatible legacy alias if needed
  receipt_type?: AnalysisType;
  tiny_red_flag?: string;
}

export interface TemplateMeta {
  id: ReceiptTemplateId;
  name: string;
  subtitle: string;
  accentBg: string;
  accentText: string;
  borderHex: string;
}

export const RECEIPT_TEMPLATES: TemplateMeta[] = [
  {
    id: 'cafe',
    name: 'Café Bill',
    subtitle: 'Classic thermal coffee-shop receipt',
    accentBg: '#FFFCF5',
    accentText: '#FF6B35',
    borderHex: '#E9DCCB',
  },
  {
    id: 'wedding',
    name: 'Wedding Invite',
    subtitle: 'Brand & audience celebration card',
    accentBg: '#FFF5F0',
    accentText: '#B85D6E',
    borderHex: '#E8CFC8',
  },
  {
    id: 'doctor',
    name: "Doctor's Rx",
    subtitle: "Dr. Jammie's brand checkup slip",
    accentBg: '#F6FAFD',
    accentText: '#2A628F',
    borderHex: '#C9DCEB',
  },
  {
    id: 'movie',
    name: 'Movie Ticket',
    subtitle: 'Cinema premiere stub & critics take',
    accentBg: '#231C1A',
    accentText: '#FF6B35',
    borderHex: '#463732',
  },
  {
    id: 'boarding',
    name: 'Boarding Pass',
    subtitle: 'First-class brand departure ticket',
    accentBg: '#FFFCF5',
    accentText: '#202020',
    borderHex: '#D9CCBA',
  },
  {
    id: 'newspaper',
    name: 'Daily Times',
    subtitle: 'Retro broadsheet front-page print',
    accentBg: '#F7F2E6',
    accentText: '#202020',
    borderHex: '#CFC6B4',
  },
  {
    id: 'invoice',
    name: 'Shopping Invoice',
    subtitle: 'Modern itemised retail boutique bill',
    accentBg: '#FFFCF5',
    accentText: '#FF6B35',
    borderHex: '#E9DCCB',
  },
  {
    id: 'fortune',
    name: 'Fortune Card',
    subtitle: 'Mystical star-deck brand reading',
    accentBg: '#221836',
    accentText: '#F5C469',
    borderHex: '#4A386E',
  },
];

export function pickRandomTemplate(excludeId?: ReceiptTemplateId | null): ReceiptTemplateId {
  const candidates = excludeId
    ? RECEIPT_TEMPLATES.filter((t) => t.id !== excludeId)
    : RECEIPT_TEMPLATES;
  const idx = Math.floor(Math.random() * candidates.length);
  return candidates[idx].id;
}

export const OFFICIAL_JAMMIE_URL = 'https://jammie.ai/';

/**
 * Returns the official Jammie destination URL.
 * Respects VITE_JAMMIE_URL if explicitly overridden with a valid http(s) URL,
 * otherwise defaults to Jammie's official website https://jammie.ai/.
 */
export function getConfiguredJammieUrl(): string {
  const raw = (import.meta.env.VITE_JAMMIE_URL as string | undefined)?.trim();
  if (raw) {
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.toString();
      }
    } catch {
      // fall through to official URL
    }
  }
  return OFFICIAL_JAMMIE_URL;
}

export const DEMO_CHAI_AND_CODE_RECEIPT: BrandReceiptData = {
  brand_name: 'CHAI & CODE',
  analysis_type: 'VERIFIED INSIGHTS',
  sources_reviewed: ['Illustrative demo homepage headline', 'Illustrative demo product description'],
  brand_personality: 'A startup founder who runs on ginger tea and big ideas.',
  brand_claim: '"Reinventing the future of tea."',
  green_flag: 'A memorable name and a strong visual identity that stands out immediately.',
  red_flags: [
    {
      title: 'Your value proposition needs more clarity.',
      observation:
        'The homepage headline describes the brand as innovative, but the visible homepage content does not clearly explain what makes its products different.',
      evidence: 'Headline reads "Reinventing the future of tea" without mentioning blend origin, brew style, or target drinker.',
      source: 'Homepage headline and product description (Illustrative Demo)',
      business_impact:
        'A first-time visitor may not immediately understand what the business offers or why they should choose it over ordinary chai brands.',
      recommendation:
        'Replace a broad headline with a clear benefit-led message explaining the product and who it is brewed for.',
      example_improvement: 'Freshly brewed chai for people who build big ideas.',
      confidence: 'Medium',
    },
  ],
  opportunities: [
    'Highlight signature ingredients (ginger, cardamom, Assam leaf) right beside the founder story.',
    'Add a clear first-order bundle CTA on the hero section for remote teams and late-night builders.',
  ],
  advertising_opportunity:
    'Run short founder-pov video ads pairing late-night coding moments with freshly spiced chai pours instead of generic lifestyle stock clips.',
  recommended_action:
    'Rewrite the hero headline to pair what you sell with who it serves, then test that exact hook in your next social ad.',
  confidence: 'Medium',
  final_verdict: 'Small cup. Big startup energy.',
  unexpected_charge: 'Premium aesthetics — ₹499.',
  jammie_message: 'Bold identity deserves ads with just as much flavour.',
  generated_date: 'DEMO EDITION',
  receipt_number: 'JM-0499',
  is_demo: true,
};
