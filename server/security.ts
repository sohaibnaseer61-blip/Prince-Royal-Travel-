import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { NextFunction, Request, Response } from 'express';

const IN_MEMORY_SESSION_KEY = crypto.randomBytes(32).toString('hex');

function getSigningSecret(): string {
  return process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : IN_MEMORY_SESSION_KEY;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 });
  return `${salt}:${derived.toString('hex')}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  try {
    const expectedBuf = Buffer.from(expectedHex, 'hex');
    const actualBuf = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 });
    if (expectedBuf.length !== actualBuf.length) return false;
    return crypto.timingSafeEqual(expectedBuf, actualBuf);
  } catch {
    return false;
  }
}

export function constantTimeEquals(a: string, b: string): boolean {
  const hmacKey = getSigningSecret();
  const digestA = crypto.createHmac('sha256', hmacKey).update(a).digest();
  const digestB = crypto.createHmac('sha256', hmacKey).update(b).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

export function generateOpaqueToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

export function hashToken(rawToken: string): string {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}

export function getClientIp(req: Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim().slice(0, 64);
  }
  return (req.socket?.remoteAddress || 'unknown').slice(0, 64);
}

// HMAC-signed CSRF token bound to User-Agent + 2-hour TTL
export function createCsrfToken(req: Request): string {
  const ua = String(req.headers['user-agent'] || '').slice(0, 120);
  const nonce = crypto.randomBytes(16).toString('hex');
  const issuedAt = Date.now().toString(36);
  const payload = `${nonce}.${issuedAt}`;
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`${payload}.${ua}`)
    .digest('hex');
  return `${payload}.${sig}`;
}

export function verifyCsrfToken(token: string, req: Request): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [nonce, issuedAtB36, sigHex] = parts;
  if (!nonce || !issuedAtB36 || !sigHex) return false;

  const issuedAt = Number.parseInt(issuedAtB36, 36);
  if (!Number.isFinite(issuedAt)) return false;
  const ageMs = Date.now() - issuedAt;
  if (ageMs < -60_000 || ageMs > 2 * 60 * 60 * 1000) return false;

  const ua = String(req.headers['user-agent'] || '').slice(0, 120);
  const expectedHex = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`${nonce}.${issuedAtB36}.${ua}`)
    .digest('hex');

  try {
    const sigBuf = Buffer.from(sigHex, 'hex');
    const expBuf = Buffer.from(expectedHex, 'hex');
    if (sigBuf.length !== expBuf.length) return false;
    return crypto.timingSafeEqual(sigBuf, expBuf);
  } catch {
    return false;
  }
}

export function verifySameOrigin(req: Request): boolean {
  const origin = req.headers.origin;
  const host = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().split(',')[0].trim();
  if (!origin) {
    // Allow same-origin requests where Origin header is omitted if X-Requested-With or CSRF token is checked
    const referer = req.headers.referer;
    if (!referer) return true;
    try {
      const refUrl = new URL(referer);
      return Boolean(host && refUrl.host === host);
    } catch {
      return false;
    }
  }
  try {
    const originUrl = new URL(origin);
    return Boolean(host && originUrl.host === host);
  } catch {
    return false;
  }
}

export function csrfProtectionMiddleware(req: Request, res: Response, next: NextFunction): void {
  const method = req.method.toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    next();
    return;
  }

  if (!verifySameOrigin(req)) {
    res.status(403).json({ error: 'Request origin check failed.' });
    return;
  }

  const headerToken = req.headers['x-csrf-token'];
  const token = typeof headerToken === 'string' ? headerToken.trim() : '';
  if (!verifyCsrfToken(token, req)) {
    res.status(403).json({ error: 'Invalid or expired security token. Please refresh and try again.' });
    return;
  }

  next();
}

// Sliding window rate limiter
interface RateEntry {
  timestamps: number[];
}

export function createRateLimiter(options: {
  windowMs: number;
  max: number;
  keyPrefix: string;
  message?: string;
}) {
  const store = new Map<string, RateEntry>();

  return (req: Request, res: Response, next: NextFunction): void => {
    const now = Date.now();
    const key = `${options.keyPrefix}:${getClientIp(req)}`;
    const entry = store.get(key) || { timestamps: [] };
    entry.timestamps = entry.timestamps.filter((ts) => now - ts < options.windowMs);

    if (entry.timestamps.length >= options.max) {
      const oldest = entry.timestamps[0] || now;
      const retryAfterSec = Math.max(1, Math.ceil((options.windowMs - (now - oldest)) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({
        error: options.message || 'Too many requests. Please wait a moment before trying again.',
        retryAfterSeconds: retryAfterSec,
      });
      return;
    }

    entry.timestamps.push(now);
    store.set(key, entry);

    if (store.size > 5000) {
      for (const [k, v] of store.entries()) {
        const recent = v.timestamps.filter((ts) => now - ts < options.windowMs);
        if (recent.length === 0) store.delete(k);
        else store.set(k, { timestamps: recent });
      }
    }

    next();
  };
}

// Brute-force login protection
interface BruteForceRecord {
  failures: number;
  lockedUntil: number;
  firstFailureAt: number;
}

const LOGIN_ATTEMPTS = new Map<string, BruteForceRecord>();
const MAX_LOGIN_FAILURES = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000;

export function checkLoginLockout(req: Request, username: string): { locked: boolean; retryAfterSeconds: number } {
  const key = `${getClientIp(req)}:${username.toLowerCase()}`;
  const rec = LOGIN_ATTEMPTS.get(key);
  if (!rec) return { locked: false, retryAfterSeconds: 0 };

  const now = Date.now();
  if (rec.lockedUntil > now) {
    return {
      locked: true,
      retryAfterSeconds: Math.max(1, Math.ceil((rec.lockedUntil - now) / 1000)),
    };
  }
  if (now - rec.firstFailureAt > LOCKOUT_WINDOW_MS) {
    LOGIN_ATTEMPTS.delete(key);
    return { locked: false, retryAfterSeconds: 0 };
  }
  return { locked: false, retryAfterSeconds: 0 };
}

export function recordFailedLogin(req: Request, username: string): { locked: boolean; remainingAttempts: number; retryAfterSeconds: number } {
  const key = `${getClientIp(req)}:${username.toLowerCase()}`;
  const now = Date.now();
  const existing = LOGIN_ATTEMPTS.get(key);

  if (!existing || now - existing.firstFailureAt > LOCKOUT_WINDOW_MS) {
    LOGIN_ATTEMPTS.set(key, {
      failures: 1,
      lockedUntil: 0,
      firstFailureAt: now,
    });
    return { locked: false, remainingAttempts: MAX_LOGIN_FAILURES - 1, retryAfterSeconds: 0 };
  }

  const nextFailures = existing.failures + 1;
  if (nextFailures >= MAX_LOGIN_FAILURES) {
    const lockedUntil = now + LOCKOUT_WINDOW_MS;
    LOGIN_ATTEMPTS.set(key, {
      failures: nextFailures,
      lockedUntil,
      firstFailureAt: existing.firstFailureAt,
    });
    return {
      locked: true,
      remainingAttempts: 0,
      retryAfterSeconds: Math.ceil(LOCKOUT_WINDOW_MS / 1000),
    };
  }

  LOGIN_ATTEMPTS.set(key, {
    failures: nextFailures,
    lockedUntil: 0,
    firstFailureAt: existing.firstFailureAt,
  });
  return {
    locked: false,
    remainingAttempts: MAX_LOGIN_FAILURES - nextFailures,
    retryAfterSeconds: 0,
  };
}

export function clearFailedLogins(req: Request, username: string): void {
  const key = `${getClientIp(req)}:${username.toLowerCase()}`;
  LOGIN_ATTEMPTS.delete(key);
}

// Strict input sanitization & validation helpers
export function sanitizePlainText(value: unknown, maxLen = 500): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]{1,64}@[^\s@]{1,253}\.[^\s@]{2,24}$/.test(value);
}

export function isValidPhone(value: string): boolean {
  return /^[+\d][\d\s().-]{6,24}$/.test(value);
}

export function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(parsed);
}

export function sanitizeCsvCell(value: unknown): string {
  const str = String(value ?? '').replace(/\r?\n/g, ' ');
  // Neutralize CSV formula injection prefixes
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

// Security HTTP headers middleware
export function securityHeadersMiddleware(req: Request, res: Response, next: NextFunction): void {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');

  if (req.secure || req.headers['x-forwarded-proto'] === 'https') {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }

  // Content Security Policy tuned for Vite SPA + Google Fonts + Google Maps Platform + Vercel Analytics + local assets
  res.setHeader(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://maps.googleapis.com https://maps.gstatic.com https://va.vercel-scripts.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https://maps.googleapis.com https://maps.gstatic.com https://*.googleapis.com https://*.gstatic.com",
      "connect-src 'self' ws: wss: https://maps.googleapis.com https://maps.gstatic.com https://*.googleapis.com https://va.vercel-scripts.com https://vitals.vercel-insights.com",
      "worker-src 'self' blob:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ')
  );

  next();
}

// Secure image upload via Magic-Byte inspection & path confinement
const UPLOADS_DIR = process.env.VERCEL
  ? path.resolve('/tmp', 'prince-royal-uploads')
  : path.resolve(process.cwd(), 'uploads');

export function ensureUploadsDir(): string {
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
  return UPLOADS_DIR;
}

export function detectImageTypeFromMagicBytes(buf: Buffer): { ext: 'jpg' | 'png' | 'webp'; mime: string } | null {
  if (buf.length < 12) return null;

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg' };
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return { ext: 'png', mime: 'image/png' };
  }
  // WebP: "RIFF" .... "WEBP"
  if (
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { ext: 'webp', mime: 'image/webp' };
  }
  return null;
}

export function saveValidatedImageUpload(dataBase64: string): { publicUrl: string; filename: string; sizeBytes: number } {
  if (typeof dataBase64 !== 'string' || dataBase64.length === 0) {
    throw new Error('Image payload is empty.');
  }

  // Strip optional data URI prefix safely
  const commaIdx = dataBase64.indexOf(',');
  const rawB64 = commaIdx !== -1 ? dataBase64.slice(commaIdx + 1) : dataBase64;
  const buf = Buffer.from(rawB64, 'base64');

  const maxBytes = 2 * 1024 * 1024; // 2 MB strict cap
  if (buf.length === 0 || buf.length > maxBytes) {
    throw new Error('Image size must be between 1 byte and 2 MB.');
  }

  const detected = detectImageTypeFromMagicBytes(buf);
  if (!detected) {
    throw new Error('Only valid JPEG, PNG, or WebP images are permitted.');
  }

  const baseDir = ensureUploadsDir();
  const safeFilename = `fleet_${crypto.randomUUID()}.${detected.ext}`;
  const resolvedPath = path.resolve(baseDir, safeFilename);
  if (!resolvedPath.startsWith(baseDir + path.sep)) {
    throw new Error('Invalid upload target path.');
  }

  fs.writeFileSync(resolvedPath, buf, { mode: 0o644 });
  return {
    publicUrl: `/uploads/${safeFilename}`,
    filename: safeFilename,
    sizeBytes: buf.length,
  };
}

export function resolveSafeUploadFile(requestedFilename: string): string | null {
  if (!/^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/.test(requestedFilename)) {
    return null;
  }
  const baseDir = ensureUploadsDir();
  const resolvedPath = path.resolve(baseDir, requestedFilename);
  if (!resolvedPath.startsWith(baseDir + path.sep)) {
    return null;
  }
  if (!fs.existsSync(resolvedPath)) {
    return null;
  }
  return resolvedPath;
}
