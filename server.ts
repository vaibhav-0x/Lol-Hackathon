import 'dotenv/config';
import dns from 'dns/promises';
import http from 'http';
import net from 'net';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-3.5-flash-lite';

type AnalysisType = 'VERIFIED INSIGHTS' | 'VIBE RECEIPT' | 'INSUFFICIENT EVIDENCE';
type ConfidenceLevel = 'High' | 'Medium' | 'Insufficient Evidence';

interface EvidenceRedFlag {
  title: string;
  observation: string;
  evidence: string;
  source: string;
  business_impact: string;
  recommendation: string;
  example_improvement: string;
  confidence: ConfidenceLevel;
}

interface ReceiptPayload {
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
  unexpected_charge: string;
  jammie_message: string;
  limitations_note: string;
}

interface SafeSource {
  title: string;
  url: string;
}

interface WebsiteEvidence {
  url: string;
  title: string;
  metaDescription: string;
  headings: string[];
  navLinks: string[];
  ctas: string[];
  bodyExcerpt: string;
}

// Simple in-memory sliding-window rate limiter per IP (25 req / minute)
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 25;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = rateBuckets.get(ip) ?? [];
  const recent = existing.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  if (rateBuckets.size > 2000) {
    for (const [key, timestamps] of rateBuckets.entries()) {
      if (timestamps.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        rateBuckets.delete(key);
      }
    }
  }
  return false;
}

const PRIVATE_OR_LOCAL_HOST_PATTERNS = [
  /^localhost$/i,
  /^127\./,
  /^10\./,
  /^192\.168\./,
  /^169\.254\./,
  /^0\./,
  /^100\.(6[4-9]|[7-9]\d|1[0-1]\d|12[0-7])\./,
  /^172\.(1[6-9]|2\d|3[0-1])\./,
  /^\[?::1\]?$/,
  /^\[?fe80:/i,
  /^\[?fc00:/i,
  /^\[?fd/i,
  /\.local$/i,
  /\.internal$/i,
];

function isBlockedHostname(hostname: string): boolean {
  const clean = hostname.trim().toLowerCase().replace(/\.$/, '');
  if (!clean) return true;
  return PRIVATE_OR_LOCAL_HOST_PATTERNS.some((re) => re.test(clean));
}

function isPrivateIpAddress(ip: string): boolean {
  const normalized = ip.trim().toLowerCase();
  // Unwrap IPv4-mapped IPv6 addresses like ::ffff:127.0.0.1
  const mappedV4 = normalized.startsWith('::ffff:') ? normalized.slice(7) : normalized;

  if (net.isIPv4(mappedV4)) {
    const parts = mappedV4.split('.').map((n) => Number(n));
    if (parts.length !== 4 || parts.some((n) => Number.isNaN(n))) return true;
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
    if (a >= 224) return true; // Multicast / reserved
    return false;
  }

  if (net.isIPv6(normalized)) {
    if (normalized === '::1' || normalized === '::') return true;
    if (normalized.startsWith('fc') || normalized.startsWith('fd')) return true; // Unique local
    if (normalized.startsWith('fe8') || normalized.startsWith('fe9') || normalized.startsWith('fea') || normalized.startsWith('feb')) {
      return true; // Link-local
    }
    if (normalized.startsWith('ff')) return true; // Multicast
    return false;
  }

  return true;
}

async function assertPublicHttpUrl(rawUrl: string): Promise<URL | null> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return null;
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
  if (!parsed.hostname || !parsed.hostname.includes('.') || isBlockedHostname(parsed.hostname)) {
    return null;
  }
  if (net.isIP(parsed.hostname) && isPrivateIpAddress(parsed.hostname)) {
    return null;
  }
  try {
    const records = await dns.lookup(parsed.hostname, { all: true });
    if (!records.length) return null;
    for (const rec of records) {
      if (isPrivateIpAddress(rec.address)) {
        return null;
      }
    }
    return parsed;
  } catch {
    return null;
  }
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#(\d+);/g, (_m, code) => {
      const n = Number(code);
      return Number.isFinite(n) && n >= 32 && n <= 126 ? String.fromCharCode(n) : ' ';
    });
}

function stripTags(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function extractMatches(html: string, regex: RegExp, maxItems: number, maxLen: number): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  let m: RegExpExecArray | null;
  while ((m = regex.exec(html)) !== null) {
    const text = stripTags(m[1] || '');
    if (text.length >= 2 && text.length <= maxLen && !seen.has(text.toLowerCase())) {
      seen.add(text.toLowerCase());
      out.push(text);
      if (out.length >= maxItems) break;
    }
  }
  return out;
}

function extractHtmlEvidence(url: string, rawHtml: string): WebsiteEvidence {
  const cleaned = rawHtml
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, ' ');

  const titleMatch = cleaned.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? stripTags(titleMatch[1]).slice(0, 140) : '';

  const metaDescMatch =
    cleaned.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) ||
    cleaned.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i) ||
    cleaned.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i);
  const metaDescription = metaDescMatch ? decodeHtmlEntities(metaDescMatch[1]).trim().slice(0, 260) : '';

  const headings = extractMatches(cleaned, /<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi, 10, 140);

  const navBlockMatch = cleaned.match(/<nav[^>]*>([\s\S]*?)<\/nav>/i) || cleaned.match(/<header[^>]*>([\s\S]*?)<\/header>/i);
  const navLinks = navBlockMatch
    ? extractMatches(navBlockMatch[1], /<a[^>]*>([\s\S]*?)<\/a>/gi, 10, 45)
    : [];

  const buttons = extractMatches(cleaned, /<button[^>]*>([\s\S]*?)<\/button>/gi, 8, 55);
  const anchorCtas = extractMatches(
    cleaned,
    /<a[^>]+(?:btn|button|cta)[^>]*>([\s\S]*?)<\/a>/gi,
    6,
    55
  );
  const ctas = Array.from(new Set([...buttons, ...anchorCtas])).slice(0, 10);

  const bodyMatch = cleaned.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyExcerpt = stripTags(bodyMatch ? bodyMatch[1] : cleaned).slice(0, 1800);

  return {
    url,
    title,
    metaDescription,
    headings,
    navLinks,
    ctas,
    bodyExcerpt,
  };
}

/**
 * Safely fetches public homepage HTML with strict SSRF protection
 * (DNS IP validation on every redirect hop, timeout, and byte limit).
 */
async function fetchSafeWebsiteEvidence(initialUrl: string): Promise<{
  evidence: WebsiteEvidence | null;
  note: string;
}> {
  let currentUrl = initialUrl;

  for (let hop = 0; hop <= 2; hop++) {
    const validated = await assertPublicHttpUrl(currentUrl);
    if (!validated) {
      return {
        evidence: null,
        note: 'Website address could not be verified as a public webpage.',
      };
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);

    try {
      const res = await fetch(validated.toString(), {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'User-Agent': 'BrandReceiptBot/2.0 (+https://jammie.ai/)',
          Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.1',
        },
      });
      clearTimeout(timer);

      // Handle up to 2 safe redirects
      if (res.status >= 300 && res.status < 400) {
        const location = res.headers.get('location');
        if (!location) {
          return { evidence: null, note: 'Website returned an empty redirect.' };
        }
        currentUrl = new URL(location, validated).toString();
        continue;
      }

      if (!res.ok) {
        return {
          evidence: null,
          note: `Website returned HTTP ${res.status} and could not be read automatically.`,
        };
      }

      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      if (!contentType.includes('text/html') && !contentType.includes('application/xhtml+xml')) {
        return {
          evidence: null,
          note: 'Submitted URL did not return readable HTML homepage content.',
        };
      }

      // Stream-read up to 260 KB max
      const reader = res.body?.getReader();
      if (!reader) {
        return { evidence: null, note: 'Website returned an empty response body.' };
      }

      const chunks: Uint8Array[] = [];
      let totalBytes = 0;
      const MAX_BYTES = 260_000;

      while (totalBytes < MAX_BYTES) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          totalBytes += value.byteLength;
        }
      }
      reader.cancel().catch(() => {});

      const merged = new Uint8Array(totalBytes);
      let offset = 0;
      for (const c of chunks) {
        merged.set(c, offset);
        offset += c.byteLength;
      }

      const html = new TextDecoder('utf-8', { fatal: false }).decode(merged);
      const evidence = extractHtmlEvidence(validated.toString(), html);

      if (!evidence.title && !evidence.metaDescription && evidence.headings.length === 0 && evidence.bodyExcerpt.length < 80) {
        return {
          evidence: null,
          note: 'Website appears to require JavaScript rendering or blocked automated reading.',
        };
      }

      return {
        evidence,
        note: `Retrieved public homepage HTML from ${validated.hostname}.`,
      };
    } catch {
      clearTimeout(timer);
      return {
        evidence: null,
        note: 'Could not reach the website within the timeout window.',
      };
    }
  }

  return {
    evidence: null,
    note: 'Website redirected too many times to read automatically.',
  };
}

function classifyAndValidateBrandInput(rawInput: string):
  | {
      ok: true;
      normalizedText: string;
      validatedUrl: string | null;
    }
  | {
      ok: false;
      error: string;
    } {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { ok: false, error: 'Please enter a brand name or website URL.' };
  }
  if (trimmed.length < 2) {
    return { ok: false, error: 'Please enter at least 2 characters so we can identify the brand.' };
  }
  if (trimmed.length > 200) {
    return { ok: false, error: 'Please keep your brand name or URL under 200 characters.' };
  }

  if (/^(javascript|data|vbscript|file|ftp):/i.test(trimmed)) {
    return { ok: false, error: 'Please enter a standard brand name or public https:// website URL.' };
  }

  const looksLikeUrl =
    /^https?:\/\//i.test(trimmed) ||
    (!trimmed.includes(' ') && /^[a-z0-9-]+(\.[a-z0-9-]+)+([/?#].*)?$/i.test(trimmed));

  if (looksLikeUrl) {
    const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        return { ok: false, error: 'Only public http:// and https:// URLs are supported.' };
      }
      if (!parsed.hostname || !parsed.hostname.includes('.') || isBlockedHostname(parsed.hostname)) {
        return {
          ok: false,
          error: 'Please enter a public brand website URL rather than a local or private network address.',
        };
      }
      return {
        ok: true,
        normalizedText: trimmed,
        validatedUrl: parsed.toString(),
      };
    } catch {
      return { ok: false, error: 'That website URL does not look valid. Try e.g. nike.com or Nike.' };
    }
  }

  return {
    ok: true,
    normalizedText: trimmed,
    validatedUrl: null,
  };
}

function createGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('MISSING_GEMINI_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const SYSTEM_INSTRUCTION = `You are a sharp, helpful senior brand strategist and witty meme-culture copywriter for "BrandLOL by Jammie".
You produce BOTH:
1) A fun, witty, shareable brand receipt summary (friendly, clever, never mean or defamatory).
2) Evidence-based, practical marketing insights that a real small business owner or founder can genuinely act on.

STRICT EVIDENCE & ANTI-HALLUCINATION RULES:
1. NEVER invent red flags just to fill a section.
2. NEVER pretend you accessed Instagram, Facebook, Meta Ads, Google Ads, private analytics, or customer reviews if they were NOT provided in the prompt evidence.
3. NEVER invent website problems, fake customer complaints, fake poor reviews, fake competitor comparisons, or unverified revenue/conversion claims.
4. NEVER treat personal aesthetic taste as a factual business problem.
5. Every item in red_flags MUST cite actual evidence from:
   - The retrieved website HTML evidence provided in the prompt, OR
   - User-supplied brand/product/audience/marketing copy provided in the prompt, OR
   - Undeniable, widely documented public positioning of a major globally known brand (e.g. Nike, Apple, Zomato, Spotify, Duolingo, IKEA).
6. If the brand is well-known OR real website/user evidence was supplied, and you find 1–2 genuine observable marketing issues (such as unclear value proposition, weak CTA specificity, missing differentiation, messaging overload, or under-leveraged brand angle), include them in red_flags with concrete evidence, source, business_impact, practical recommendation, example_improvement (real improved headline/CTA/ad copy!), and confidence ("High" or "Medium").
7. If you reviewed solid information and genuinely find NO major marketing red flags, set red_flags to an EMPTY array [] and analysis_type to "VERIFIED INSIGHTS", focusing on positive opportunities instead.
8. If the brand is unfamiliar/new/fictional AND neither live website evidence nor user-supplied brand details were provided:
   - Set analysis_type to "INSUFFICIENT EVIDENCE"
   - Set confidence to "Insufficient Evidence"
   - Set red_flags to an EMPTY array [] (DO NOT fabricate problems!)
   - Clearly explain the limitation in limitations_note
   - Still provide a playful, light-hearted brand_personality, brand_claim, green_flag, unexpected_charge, final_verdict, opportunities, advertising_opportunity, and recommended_action framed honestly around the brand name alone.
9. Keep receipt copy crisp and punchy so it looks fantastic across creative card templates, and keep actionable fixes plain-English so any small business owner can apply them immediately.

Return ONLY valid JSON matching the exact schema.`;

const RECEIPT_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    brand_name: { type: Type.STRING, description: 'Clean brand name.' },
    analysis_type: {
      type: Type.STRING,
      enum: ['VERIFIED INSIGHTS', 'VIBE RECEIPT', 'INSUFFICIENT EVIDENCE'],
      description: 'VERIFIED INSIGHTS when grounded in website/user/established public evidence; INSUFFICIENT EVIDENCE when unknown brand has no retrieved evidence.',
    },
    sources_reviewed: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Honest list of sources actually reviewed (e.g. "Homepage HTML (example.com)", "User-supplied brand description", "Established public brand positioning").',
    },
    brand_personality: { type: Type.STRING, description: 'Witty 1–2 sentence brand archetype/vibe (max 150 chars).' },
    brand_claim: { type: Type.STRING, description: 'What the brand promises or projects based on evidence (max 140 chars).' },
    green_flag: { type: Type.STRING, description: 'What the brand is genuinely doing well (max 160 chars).' },
    red_flags: {
      type: Type.ARRAY,
      description: '0 to 2 genuine, evidence-based marketing issues. MUST be empty [] if insufficient evidence or no real issues found.',
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: 'Short clear marketing issue title (max 85 chars).' },
          observation: { type: Type.STRING, description: 'What was actually observed in plain language.' },
          evidence: { type: Type.STRING, description: 'Specific quote, headline, CTA, or observable fact from the source.' },
          source: { type: Type.STRING, description: 'Exact page/section/source where this was found.' },
          business_impact: { type: Type.STRING, description: 'How this affects customer understanding, trust, or conversions.' },
          recommendation: { type: Type.STRING, description: 'Practical, concrete step the business owner can implement.' },
          example_improvement: { type: Type.STRING, description: 'Concrete example of improved headline, CTA, or ad copy.' },
          confidence: {
            type: Type.STRING,
            enum: ['High', 'Medium', 'Insufficient Evidence'],
          },
        },
        required: [
          'title',
          'observation',
          'evidence',
          'source',
          'business_impact',
          'recommendation',
          'example_improvement',
          'confidence',
        ],
      },
    },
    opportunities: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '1 to 3 constructive marketing improvement opportunities.',
    },
    advertising_opportunity: {
      type: Type.STRING,
      description: 'One concrete, brand-specific advertising idea or hook worth testing.',
    },
    recommended_action: {
      type: Type.STRING,
      description: 'Single clear highest-leverage next step for the brand owner.',
    },
    confidence: {
      type: Type.STRING,
      enum: ['High', 'Medium', 'Insufficient Evidence'],
      description: 'Overall analysis confidence level.',
    },
    final_verdict: { type: Type.STRING, description: 'Memorable, shareable 1-line verdict (max 105 chars).' },
    unexpected_charge: { type: Type.STRING, description: 'Playful conceptual receipt charge (never fake retail pricing), max 105 chars.' },
    jammie_message: { type: Type.STRING, description: 'Short 1-line Jammie advertising sign-off (max 110 chars).' },
    limitations_note: {
      type: Type.STRING,
      description: 'Transparent 1-sentence note stating what sources were NOT accessed (e.g. private ad accounts, social profiles).',
    },
  },
  required: [
    'brand_name',
    'analysis_type',
    'sources_reviewed',
    'brand_personality',
    'brand_claim',
    'green_flag',
    'red_flags',
    'opportunities',
    'advertising_opportunity',
    'recommended_action',
    'confidence',
    'final_verdict',
    'unexpected_charge',
    'jammie_message',
    'limitations_note',
  ],
};

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function normalizeConfidence(val: unknown): ConfidenceLevel {
  const s = cleanText(val, 30).toLowerCase();
  if (s === 'high') return 'High';
  if (s === 'medium') return 'Medium';
  return 'Insufficient Evidence';
}

function normalizeAnalysisType(val: unknown): AnalysisType {
  const s = cleanText(val, 30).toUpperCase();
  if (s === 'VERIFIED INSIGHTS') return 'VERIFIED INSIGHTS';
  if (s === 'INSUFFICIENT EVIDENCE') return 'INSUFFICIENT EVIDENCE';
  return 'VIBE RECEIPT';
}

function parseAndValidateReceiptJson(rawText: string): ReceiptPayload | null {
  let cleaned = rawText.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
  }
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(cleaned) as Record<string, unknown>;
  } catch {
    return null;
  }

  const brand_name = cleanText(parsed.brand_name, 65);
  const analysis_type = normalizeAnalysisType(parsed.analysis_type);
  const confidence = normalizeConfidence(parsed.confidence);
  const brand_personality = cleanText(parsed.brand_personality, 240);
  const brand_claim = cleanText(parsed.brand_claim, 220);
  const green_flag = cleanText(parsed.green_flag, 240);
  const advertising_opportunity = cleanText(parsed.advertising_opportunity, 280);
  const recommended_action = cleanText(parsed.recommended_action, 260);
  const final_verdict = cleanText(parsed.final_verdict, 180);
  const unexpected_charge = cleanText(parsed.unexpected_charge, 160) || 'Distinct brand energy — Priceless';
  const jammie_message = cleanText(parsed.jammie_message, 180) || 'Great brand clarity makes every ad work harder.';
  const limitations_note =
    cleanText(parsed.limitations_note, 260) ||
    'Private analytics, paid ad accounts, and gated social profiles were not accessed.';

  const sources_reviewed = Array.isArray(parsed.sources_reviewed)
    ? parsed.sources_reviewed
        .map((s) => cleanText(s, 110))
        .filter(Boolean)
        .slice(0, 6)
    : [];

  const opportunities = Array.isArray(parsed.opportunities)
    ? parsed.opportunities
        .map((s) => cleanText(s, 220))
        .filter(Boolean)
        .slice(0, 3)
    : [];

  const rawFlags = Array.isArray(parsed.red_flags) ? parsed.red_flags : [];
  const red_flags: EvidenceRedFlag[] =
    analysis_type === 'INSUFFICIENT EVIDENCE'
      ? []
      : rawFlags
          .map((item) => {
            if (!item || typeof item !== 'object') return null;
            const obj = item as Record<string, unknown>;
            const title = cleanText(obj.title, 120);
            const observation = cleanText(obj.observation, 320);
            const evidence = cleanText(obj.evidence, 280);
            const source = cleanText(obj.source, 140);
            const business_impact = cleanText(obj.business_impact, 280);
            const recommendation = cleanText(obj.recommendation, 300);
            const example_improvement = cleanText(obj.example_improvement, 240);
            const flagConf = normalizeConfidence(obj.confidence);
            if (!title || !observation || !source || !recommendation) return null;
            return {
              title,
              observation,
              evidence: evidence || observation,
              source,
              business_impact: business_impact || 'Clearer communication helps first-time visitors trust and understand the offer faster.',
              recommendation,
              example_improvement: example_improvement || recommendation,
              confidence: flagConf,
            };
          })
          .filter((x): x is EvidenceRedFlag => x !== null)
          .slice(0, 2);

  if (
    !brand_name ||
    !brand_personality ||
    !brand_claim ||
    !green_flag ||
    !advertising_opportunity ||
    !recommended_action ||
    !final_verdict
  ) {
    return null;
  }

  return {
    brand_name,
    analysis_type,
    sources_reviewed: sources_reviewed.length ? sources_reviewed : ['Submitted brand input'],
    brand_personality,
    brand_claim,
    green_flag,
    red_flags,
    opportunities: opportunities.length ? opportunities : [advertising_opportunity],
    advertising_opportunity,
    recommended_action,
    confidence,
    final_verdict,
    unexpected_charge,
    jammie_message,
    limitations_note,
  };
}

function formatReceiptDate(): string {
  return new Intl.DateTimeFormat('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
    .format(new Date())
    .toUpperCase();
}

function generateReceiptNumber(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `JM-${num}`;
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '24kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/generate-receipt', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Whoa, our receipt printer is running hot! Please wait a moment and try again.',
      });
      return;
    }

    const body = req.body as {
      input?: unknown;
      brandContext?: unknown;
      brandDescription?: unknown;
      productDescription?: unknown;
      targetAudience?: unknown;
      extraMaterial?: unknown;
    } | undefined;

    const rawInput = typeof body?.input === 'string' ? body.input : '';
    const brandDescription = cleanText(body?.brandDescription ?? body?.brandContext, 400);
    const productDescription = cleanText(body?.productDescription, 400);
    const targetAudience = cleanText(body?.targetAudience, 250);
    const extraMaterial = cleanText(body?.extraMaterial, 600);

    const validation = classifyAndValidateBrandInput(rawInput);
    if (!validation.ok) {
      res.status(400).json({ error: validation.error });
      return;
    }

    let ai: GoogleGenAI;
    try {
      ai = createGeminiClient();
    } catch {
      res.status(503).json({
        error:
          'The Gemini API key is not configured yet on the server. Please add GEMINI_API_KEY in Settings > Secrets and try again.',
      });
      return;
    }

    // Safely extract real homepage HTML evidence when a public website URL was submitted
    let websiteEvidence: WebsiteEvidence | null = null;
    let websiteNote = 'No website URL was supplied.';
    const safeSources: SafeSource[] = [];

    if (validation.validatedUrl) {
      const extracted = await fetchSafeWebsiteEvidence(validation.validatedUrl);
      websiteEvidence = extracted.evidence;
      websiteNote = extracted.note;
      if (websiteEvidence) {
        safeSources.push({
          title: websiteEvidence.title || new URL(websiteEvidence.url).hostname,
          url: websiteEvidence.url,
        });
      }
    }

    const promptSections: string[] = [
      `Brand query: ${validation.validatedUrl ?? validation.normalizedText}`,
      `Website extraction status: ${websiteNote}`,
    ];

    if (websiteEvidence) {
      promptSections.push(
        `--- RETRIEVED PUBLIC HOMEPAGE EVIDENCE (${websiteEvidence.url}) ---`,
        `Page title: ${websiteEvidence.title || '(none)'}`,
        `Meta description: ${websiteEvidence.metaDescription || '(none)'}`,
        `Navigation links: ${websiteEvidence.navLinks.length ? websiteEvidence.navLinks.join(' | ') : '(none extracted)'}`,
        `Headings (H1-H3): ${websiteEvidence.headings.length ? websiteEvidence.headings.join(' | ') : '(none extracted)'}`,
        `CTA buttons/links: ${websiteEvidence.ctas.length ? websiteEvidence.ctas.join(' | ') : '(none extracted)'}`,
        `Visible homepage text excerpt: ${websiteEvidence.bodyExcerpt}`,
        '--- END WEBSITE EVIDENCE ---'
      );
    }

    const hasUserDetails = Boolean(brandDescription || productDescription || targetAudience || extraMaterial);
    if (hasUserDetails) {
      promptSections.push('--- USER-PROVIDED BRAND DETAILS ---');
      if (brandDescription) promptSections.push(`Short brand description: ${brandDescription}`);
      if (productDescription) promptSections.push(`Product / offer description: ${productDescription}`);
      if (targetAudience) promptSections.push(`Target audience: ${targetAudience}`);
      if (extraMaterial) promptSections.push(`Additional website / marketing copy: ${extraMaterial}`);
      promptSections.push('--- END USER DETAILS ---');
    }

    promptSections.push(
      'REMINDER: Never fabricate website issues, fake reviews, or unseen social/ad data. If this is an unfamiliar/new brand and NEITHER live website evidence NOR user-provided details exist, set analysis_type="INSUFFICIENT EVIDENCE", confidence="Insufficient Evidence", and red_flags=[]. Otherwise ground every red flag directly in the retrieved website evidence, user-provided details, or undeniable public positioning of a globally known brand.'
    );

    try {
      const retryDelays = [0, 600, 1400];
      let response = null;
      let lastErr: unknown = null;

      for (let attempt = 0; attempt < retryDelays.length; attempt++) {
        if (retryDelays[attempt] > 0) {
          await new Promise((r) => setTimeout(r, retryDelays[attempt]));
        }
        try {
          response = await ai.models.generateContent({
            model: MODEL_NAME,
            contents: promptSections.join('\n'),
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              responseMimeType: 'application/json',
              responseSchema: RECEIPT_SCHEMA,
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            },
          });
          break;
        } catch (err: unknown) {
          lastErr = err;
          const errStatus = (err as { status?: number })?.status;
          if (errStatus === 400 || errStatus === 401 || errStatus === 403 || errStatus === 429) {
            throw err;
          }
        }
      }

      if (!response) {
        throw lastErr ?? new Error('No response returned from Gemini.');
      }

      const text = response.text;
      if (!text) {
        res.status(502).json({
          error: 'The receipt printer returned an empty slip. Please try printing again.',
        });
        return;
      }

      const validated = parseAndValidateReceiptJson(text);
      if (!validated) {
        res.status(502).json({
          error: 'We got a smudged receipt from the AI printer. Please click Print My Receipt again.',
        });
        return;
      }

      res.json({
        receipt: {
          ...validated,
          generated_date: formatReceiptDate(),
          receipt_number: generateReceiptNumber(),
          is_demo: false,
          sources: safeSources,
        },
      });
    } catch (err: unknown) {
      const status = (err as { status?: number })?.status;
      const message = err instanceof Error ? err.message : String(err);
      console.error('[BrandReceipt API Error]', status, message);

      if (status === 401 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(message)) {
        res.status(403).json({
          error: 'Gemini API authentication failed. Please verify GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      if (status === 429 || /RESOURCE_EXHAUSTED/i.test(message)) {
        res.status(429).json({
          error: 'The AI receipt printer hit a temporary rate limit. Please wait a few seconds and try again.',
        });
        return;
      }

      if (status === 503 || /UNAVAILABLE|high demand/i.test(message)) {
        res.status(503).json({
          error: 'The AI service is seeing a brief spike in traffic. Please click Try Printing Again in a few seconds.',
        });
        return;
      }

      res.status(500).json({
        error: 'Something jammed the receipt printer. Please try again in a moment.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      base: '/',
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : { server: httpServer },
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use('/Hackathon-Project', express.static(distPath));
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Brand Receipt by Jammie running on http://localhost:${PORT}`);
  });
}

startServer();
