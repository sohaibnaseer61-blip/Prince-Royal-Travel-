# Security Summary

**Reviewed Files**: 16
**Issues Resolved**: 4

### Issues Resolved
| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Unprotected Admin & Data Operations | `server/routes.ts` | 44 | Admin routes and management actions required server-side authentication, brute-force protection, and persistent storage instead of unverified client state. | High | Fixed | Added `scrypt` password hashing, one-time initial admin claim (`BEGIN IMMEDIATE`), Bearer token session verification (`admin_sessions` with SHA-256 hashed tokens), and 5-attempt / 15-minute brute-force lockouts. |
| Missing CSRF & Spam Guards on Public Forms | `server/routes.ts` | 170 | Booking and contact forms needed server-side request forgery validation, rate limiting, and automated spam rejection. | Medium | Fixed | Added HMAC-SHA256 signed `X-CSRF-Token` verification, `Origin`/`Referer` host checks, sliding-window rate limiters, honeypot field traps, and minimum render-to-submit timing checks. |
| File Upload & Path Validation | `server/security.ts` | 365 | Uploaded fleet images could be spoofed by file extension or manipulated path segments if not checked on the server. | High | Fixed | Enforced magic-byte inspection (`JPEG`, `PNG`, `WebP`), strict 2 MB size cap, UUID-generated filenames, `path.resolve` directory confinement inside `uploads/`, and `nosniff` + restricted CSP headers on `/uploads/:filename`. |
| CSV Export & Input Sanitization | `server/security.ts` | 265 | User-submitted strings and exported booking spreadsheets needed server-side sanitization against script/HTML injection and spreadsheet formula injection. | Medium | Fixed | Stripped control characters and angle brackets across all inputs (`sanitizePlainText`), parameterized every SQLite query (`DatabaseSync`), and prefixed formula-leading characters in CSV exports (`sanitizeCsvCell`). |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| Secrets & Environment Isolation | `.env.example` | Server secrets (`GEMINI_API_KEY`, `ADMIN_PASSCODE`) are declared as empty placeholders and read strictly server-side via `process.env`. |
| Database Queries (SQL Injection) | `server/db.ts` | All reads, writes, filters, and search patterns use prepared `?` parameterized SQLite statements with WAL mode enabled. |
| Password Hashing & Brute-Force Protection | `server/security.ts` | Admin passwords use `crypto.scryptSync` with per-user random 16-byte salts and `crypto.timingSafeEqual`; repeated login failures lock out attempts for 15 minutes. |
| Session Token Handling | `src/pages/admin/AdminDashboardPage.tsx` | Admin Bearer tokens are held strictly in React component memory and never written to `localStorage` or `sessionStorage`. |
| Security HTTP Headers & Error Safety | `server.ts` | Disables `x-powered-by`, enforces `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS on HTTPS, strict JSON payload caps, and generic 500 error responses. |

## PoC Verification

### 1. Unauthenticated Access to Admin Dashboard Endpoints

#### Summary
| Field | Value |
|---|---|
| Issue Type | Missing Authentication Check |
| Impact | High |
| Affected File | `server/routes.ts:44` |
| Test Scenario | `GET /api/admin/overview` or `PATCH /api/admin/bookings/1` sent without a valid `Authorization: Bearer <token>` header |

#### How It Was Fixed
Added `requireAdminAuth` middleware to all `/api/admin/*` management and export routes. Requests must carry a valid opaque session token whose SHA-256 digest matches a non-expired row in `admin_sessions`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Unauthenticated request hits `GET /api/admin/overview` | `requireAdminAuth` executes at `server/routes.ts:44` |
| 2 | `req.headers.authorization` is checked for `Bearer ` prefix and token length (`server/routes.ts:46-55`) | Missing or malformed token detected |
| 3 | Middleware returns HTTP `401` (`Authentication required.`) without querying bookings or admin data | **Handled Safely** |

#### Conclusion
**Fix Verified** - No admin metrics, bookings, customer records, fleet edits, or CSV exports can be accessed or modified without an active server-verified session.

---

### 2. Malicious File Upload & Path Traversal Attempt

#### Summary
| Field | Value |
|---|---|
| Issue Type | Unsafe File Upload / Path Traversal |
| Impact | High |
| Affected File | `server/security.ts:365` |
| Test Scenario | Uploading a spoofed HTML/SVG payload or requesting `GET /uploads/../../server.ts` |

#### How It Was Fixed
`saveValidatedImageUpload` validates decoded binary magic bytes (`JPEG`, `PNG`, `WebP`) under a 2 MB cap and generates a fresh UUID filename confined inside `uploads/`. `resolveSafeUploadFile` enforces strict alphanumeric + image-extension matching and verifies `path.resolve` stays inside `uploads/`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Spoofed payload reaches `POST /api/admin/upload` (`server/routes.ts:951`) | Enters `saveValidatedImageUpload` |
| 2 | `detectImageTypeFromMagicBytes(buf)` inspects binary headers (`server/security.ts:335-363`) | Non-JPEG/PNG/WebP bytes rejected with HTTP `400` |
| 3 | Traversal filename hits `GET /uploads/:filename` (`server/routes.ts:336`) | Regex & prefix confinement at `server/security.ts:400-408` returns HTTP `404` |

#### Conclusion
**Fix Verified** - Only genuine JPEG, PNG, or WebP images up to 2 MB can be uploaded, and uploaded file serving is strictly confined to `uploads/` with `nosniff` and `default-src 'none'`.

---

### 3. SQL Injection & Search Filter Manipulation

#### Summary
| Field | Value |
|---|---|
| Issue Type | Query Injection |
| Impact | High |
| Affected File | `server/routes.ts:674` |
| Test Scenario | `GET /api/admin/bookings?q=' OR '1'='1&status=Confirmed' UNION SELECT 1--` |

#### How It Was Fixed
Query filters validate status values against an explicit allowlist (`['Pending', 'Confirmed', 'Cancelled']`), validate ISO dates (`YYYY-MM-DD`), and pass all search strings as bound `?` parameters to SQLite prepared statements.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Crafted query parameters arrive at `GET /api/admin/bookings` (`server/routes.ts:674`) | Sanitized via `sanitizePlainText` |
| 2 | `status` fails allowlist check (`server/routes.ts:683`) and is ignored; `search` is bound as `?` (`server/routes.ts:696-706`) | Treated strictly as literal text pattern |
| 3 | SQLite executes parameterized statement without altering query structure | **Handled Safely** |

#### Conclusion
**Fix Verified** - User-supplied filters and form inputs can never alter SQL syntax or execute injected database commands.

---

### 4. Cross-Site Request Forgery & Automated Form Spam

#### Summary
| Field | Value |
|---|---|
| Issue Type | Missing CSRF Validation & Bot Spam |
| Impact | Medium |
| Affected File | `server/security.ts:121` |
| Test Scenario | Cross-origin `POST /api/bookings` without a valid `X-CSRF-Token`, or automated instant submission filling `websiteUrl` |

#### How It Was Fixed
State-changing routes enforce `csrfProtectionMiddleware` (checking `Origin`/`Referer` host match plus HMAC-SHA256 `X-CSRF-Token` verification), rate limiting (`publicSubmitLimiter`), honeypot detection (`websiteUrl`), and minimum render-to-submit duration (`>= 900ms`).

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Forged cross-site request arrives at `POST /api/bookings` (`server/routes.ts:170`) | `csrfProtectionMiddleware` runs at `server/security.ts:121` |
| 2 | Origin host mismatch or missing/expired `X-CSRF-Token` triggers HTTP `403` (`server/security.ts:128-138`) | Forged request blocked |
| 3 | Automated bot filling `websiteUrl` or submitting `<900ms` fails traps at `server/routes.ts:174-183` | Rejected with HTTP `400` |

#### Conclusion
**Fix Verified** - Cross-origin forged submissions and scripted form spam are blocked before touching the database.
