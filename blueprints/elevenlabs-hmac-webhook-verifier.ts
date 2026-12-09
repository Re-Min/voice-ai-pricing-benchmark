/**
 * CallAgentBench Production ElevenAgents Webhook Verifier (Zero Dependencies)
 * Source: https://callagentbench.com/en/blueprints
 * License: MIT
 *
 * Verifies the `ElevenLabs-Signature: t=<unix_sec>,v0=<hex_hmac>` header using
 * constant-time comparison and a strict 300-second replay-attack tolerance window.
 */
import crypto from 'node:crypto';

export interface VerifyOptions {
  /** Raw UTF-8 request body string (NEVER re-serialized JSON.stringify) */
  rawBody: string;
  /** Exact `ElevenLabs-Signature` HTTP header value */
  signatureHeader: string | null | undefined;
  /** Shared webhook signing secret from ElevenAgents Dashboard */
  webhookSecret: string;
  /** Replay window tolerance in seconds (default: 300s / 5 minutes) */
  toleranceSeconds?: number;
  /** Optional clock override in unix seconds for deterministic unit testing */
  nowSeconds?: number;
}

export interface VerifyResult {
  valid: boolean;
  reason?: 'missing_header' | 'missing_secret' | 'malformed_header' | 'timestamp_expired' | 'signature_mismatch';
  timestamp?: number;
}

export function verifyElevenLabsSignature(opts: VerifyOptions): VerifyResult {
  const { rawBody, signatureHeader, webhookSecret, toleranceSeconds = 300 } = opts;
  if (!webhookSecret) return { valid: false, reason: 'missing_secret' };
  if (!signatureHeader) return { valid: false, reason: 'missing_header' };

  const parsed = new Map<string, string>();
  for (const part of signatureHeader.split(',')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    parsed.set(part.slice(0, idx).trim(), part.slice(idx + 1).trim());
  }

  const tsRaw = parsed.get('t');
  const providedSig = parsed.get('v0');
  const ts = Number(tsRaw);
  if (!tsRaw || !providedSig || !Number.isFinite(ts) || ts <= 0) {
    return { valid: false, reason: 'malformed_header' };
  }

  const now = opts.nowSeconds ?? Math.floor(Date.now() / 1000);
  if (Math.abs(now - ts) > toleranceSeconds) {
    return { valid: false, reason: 'timestamp_expired', timestamp: ts };
  }

  const expectedSig = crypto
    .createHmac('sha256', webhookSecret)
    .update(`${ts}.${rawBody}`, 'utf8')
    .digest('hex');

  const a = Buffer.from(providedSig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { valid: false, reason: 'signature_mismatch', timestamp: ts };
  }

  return { valid: true, timestamp: ts };
}

/** Helper for Next.js App Router POST Route Handlers */
export async function verifyNextRequest(
  request: Request,
  webhookSecret: string
): Promise<{ result: VerifyResult; rawBody: string }> {
  const rawBody = await request.text();
  const signatureHeader = request.headers.get('elevenlabs-signature');
  const result = verifyElevenLabsSignature({ rawBody, signatureHeader, webhookSecret });
  return { result, rawBody };
}
