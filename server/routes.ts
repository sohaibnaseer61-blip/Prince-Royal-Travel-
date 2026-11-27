import crypto from 'node:crypto';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import { db, writeAuditLog } from './db.ts';
import {
  checkLoginLockout,
  clearFailedLogins,
  constantTimeEquals,
  createCsrfToken,
  createRateLimiter,
  csrfProtectionMiddleware,
  generateOpaqueToken,
  getClientIp,
  hashPassword,
  hashToken,
  isValidEmail,
  isValidIsoDate,
  isValidPhone,
  recordFailedLogin,
  resolveSafeUploadFile,
  sanitizeCsvCell,
  sanitizePlainText,
  saveValidatedImageUpload,
  verifyPassword,
} from './security.ts';

interface AuthenticatedRequest extends Request {
  adminUser?: {
    username: string;
    role: string;
    tokenHash: string;
  };
}

function getEnvPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

function hasClaimedAdmin(): boolean {
  const row = db.prepare('SELECT COUNT(*) as count FROM admin_credentials').get() as { count: number };
  return row.count > 0;
}

function requireAdminAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }

  const rawToken = authHeader.slice(7).trim();
  if (!rawToken || rawToken.length < 32) {
    res.status(401).json({ error: 'Invalid session token.' });
    return;
  }

  const tokenHash = hashToken(rawToken);
  const now = Date.now();

  // Clean expired sessions opportunistically
  db.prepare('DELETE FROM admin_sessions WHERE expires_at <= ?').run(now);

  const session = db
    .prepare(
      `SELECT token_hash, admin_username, admin_role, expires_at
       FROM admin_sessions
       WHERE token_hash = ? AND expires_at > ?`
    )
    .get(tokenHash, now) as
    | { token_hash: string; admin_username: string; admin_role: string; expires_at: number }
    | undefined;

  if (!session) {
    res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
    return;
  }

  req.adminUser = {
    username: session.admin_username,
    role: session.admin_role,
    tokenHash: session.token_hash,
  };
  next();
}

function nextReferenceCode(prefix: string, table: 'bookings' | 'inquiries'): string {
  const year = new Date().getFullYear();
  const row = db
    .prepare(`SELECT COALESCE(MAX(id), 0) as maxId FROM ${table}`)
    .get() as { maxId: number };
  const seq = String(row.maxId + 1).padStart(4, '0');
  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `${prefix}-${year}-${seq}-${suffix}`;
}

export function registerApiRoutes(app: express.Express): void {
  const publicSubmitLimiter = createRateLimiter({
    windowMs: 10 * 60 * 1000,
    max: 15,
    keyPrefix: 'public_submit',
    message: 'Submission limit reached. Please call +44 7300 092708 or wait a few minutes.',
  });

  const authLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 20,
    keyPrefix: 'admin_auth',
    message: 'Too many authentication attempts. Please wait before retrying.',
  });

  const adminApiLimiter = createRateLimiter({
    windowMs: 60 * 1000,
    max: 120,
    keyPrefix: 'admin_api',
  });

  // 1. CSRF Token Issuance (GET)
  app.get('/api/csrf-token', (req, res) => {
    const token = createCsrfToken(req);
    res.json({ csrfToken: token });
  });

  // 2. Public Fleet Listing Endpoint (syncs Admin Panel updates to public pages)
  app.get('/api/fleet', (_req, res) => {
    const rows = db
      .prepare(
        `SELECT id, name, tier, example_models, daily_rate, passengers, luggage,
                transmission, drive_options, description, features_json, image_url, image_alt, is_active
         FROM fleet_listings
         WHERE is_active = 1
         ORDER BY rowid ASC`
      )
      .all() as Array<{
      id: string;
      name: string;
      tier: string;
      example_models: string;
      daily_rate: string;
      passengers: string;
      luggage: string;
      transmission: string;
      drive_options: string;
      description: string;
      features_json: string;
      image_url: string;
      image_alt: string;
      is_active: number;
    }>;

    const fleet = rows.map((r) => ({
      id: r.id,
      name: r.name,
      tier: r.tier,
      exampleModelsPlaceholder: r.example_models,
      ratePlaceholder: r.daily_rate,
      passengers: r.passengers,
      luggage: r.luggage,
      transmission: r.transmission,
      driveOptions: r.drive_options,
      description: r.description,
      features: JSON.parse(r.features_json || '[]') as string[],
      image: r.image_url,
      imageAlt: r.image_alt,
    }));

    res.json({ fleet });
  });

  // 3. Public Booking Submission (Protected by CSRF + Rate Limiter + Honeypot + Timing + Input Validation)
  app.post('/api/bookings', publicSubmitLimiter, csrfProtectionMiddleware, (req, res) => {
    const body = req.body || {};

    // Spam Trap 1: Honeypot field
    if (typeof body.websiteUrl === 'string' && body.websiteUrl.trim().length > 0) {
      res.status(400).json({ error: 'Invalid submission detected.' });
      return;
    }

    // Spam Trap 2: Submission speed check (< 900ms after render indicates automated bot)
    if (typeof body.formRenderedAt === 'number' && Date.now() - body.formRenderedAt < 900) {
      res.status(400).json({ error: 'Submission sent too quickly. Please review your details and try again.' });
      return;
    }

    const customerName = sanitizePlainText(body.fullName, 120);
    const customerContact = sanitizePlainText(body.phoneOrEmail, 140);
    const serviceType = sanitizePlainText(body.serviceType, 140) || 'Car Rental / Travel Request';
    const vehicleType = sanitizePlainText(body.vehicleType, 100) || 'Luxury Sedan';
    const pickupLocation = sanitizePlainText(body.pickupLocation, 160) || 'Zvartnots International Airport (EVN)';
    const destination = sanitizePlainText(body.destination, 160) || 'Yerevan & Armenia Tours';
    const pickupDate = sanitizePlainText(body.pickupDate, 20);
    const returnDate = sanitizePlainText(body.returnDate, 20) || pickupDate;
    const passengers = sanitizePlainText(body.passengers, 20) || '2';
    const notes = sanitizePlainText(body.notes, 800);

    if (customerName.length < 2) {
      res.status(400).json({ error: 'Please provide your full name (at least 2 characters).' });
      return;
    }
    if (!isValidEmail(customerContact) && !isValidPhone(customerContact)) {
      res.status(400).json({ error: 'Please provide a valid phone number or email address.' });
      return;
    }
    if (!isValidIsoDate(pickupDate)) {
      res.status(400).json({ error: 'Please select a valid pickup date.' });
      return;
    }
    if (returnDate && (!isValidIsoDate(returnDate) || returnDate < pickupDate)) {
      res.status(400).json({ error: 'Return date must be valid and not earlier than pickup date.' });
      return;
    }

    const refCode = nextReferenceCode('PRT', 'bookings');
    const now = new Date().toISOString();

    db.prepare(
      `INSERT INTO bookings (
        reference_code, customer_name, customer_contact, service_type, vehicle_type,
        pickup_location, destination, pickup_date, return_date, passengers, notes,
        status, internal_notes, source, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', '', 'Website', ?, ?)`
    ).run(
      refCode,
      customerName,
      customerContact,
      serviceType,
      vehicleType,
      pickupLocation,
      destination,
      pickupDate,
      returnDate,
      passengers,
      notes,
      now,
      now
    );

    // Upsert customer into registered_users directory
    const isEmailContact = isValidEmail(customerContact);
    db.prepare(
      `INSERT INTO registered_users (full_name, contact, email, phone, source, created_at)
       VALUES (?, ?, ?, ?, 'Booking', ?)
       ON CONFLICT(contact) DO UPDATE SET full_name = excluded.full_name`
    ).run(
      customerName,
      customerContact.toLowerCase(),
      isEmailContact ? customerContact.toLowerCase() : '',
      !isEmailContact ? customerContact : '',
      now
    );

    writeAuditLog({
      actor: 'Public Website',
      action: 'BOOKING_CREATED',
      targetType: 'booking',
      targetId: refCode,
      details: `${serviceType} (${vehicleType}) for ${customerName}`,
      ipAddress: getClientIp(req),
    });

    res.status(201).json({
      success: true,
      referenceCode: refCode,
      status: 'Pending',
    });
  });

  // 4. Public Contact Inquiry Submission
  app.post('/api/inquiries', publicSubmitLimiter, csrfProtectionMiddleware, (req, res) => {
    const body = req.body || {};

    if (typeof body.websiteUrl === 'string' && body.websiteUrl.trim().length > 0) {
      res.status(400).json({ error: 'Invalid submission detected.' });
      return;
    }
    if (typeof body.formRenderedAt === 'number' && Date.now() - body.formRenderedAt < 900) {
      res.status(400).json({ error: 'Submission sent too quickly. Please review your message and try again.' });
      return;
    }

    const name = sanitizePlainText(body.name, 120);
    const email = sanitizePlainText(body.email, 140).toLowerCase();
    const phone = sanitizePlainText(body.phone, 40);
    const subject = sanitizePlainText(body.subject, 140) || 'General Travel Inquiry';
    const message = sanitizePlainText(body.message, 1500);

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (phone && !isValidPhone(phone)) {
      res.status(400).json({ error: 'Please enter a valid phone number.' });
      return;
    }
    if (message.length < 8) {
      res.status(400).json({ error: 'Please include at least 8 characters describing your inquiry.' });
      return;
    }

    const refCode = nextReferenceCode('INQ', 'inquiries');
    const now = new Date().toISOString();

    db.prepare(
      `INSERT INTO inquiries (
        reference_code, name, email, phone, subject, message, status, internal_notes, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, 'New', '', ?, ?)`
    ).run(refCode, name, email, phone, subject, message, now, now);

    db.prepare(
      `INSERT INTO registered_users (full_name, contact, email, phone, source, created_at)
       VALUES (?, ?, ?, ?, 'Inquiry', ?)
       ON CONFLICT(contact) DO UPDATE SET full_name = excluded.full_name`
    ).run(name, email, email, phone, now);

    writeAuditLog({
      actor: 'Public Website',
      action: 'INQUIRY_CREATED',
      targetType: 'inquiry',
      targetId: refCode,
      details: `${subject} from ${name}`,
      ipAddress: getClientIp(req),
    });

    res.status(201).json({
      success: true,
      referenceCode: refCode,
      status: 'New',
    });
  });

  // 5. Safe Uploaded Image Serving (Strict path confinement + nosniff)
  app.get('/uploads/:filename', (req, res) => {
    const safePath = resolveSafeUploadFile(req.params.filename);
    if (!safePath) {
      res.status(404).json({ error: 'File not found.' });
      return;
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Security-Policy', "default-src 'none'");
    res.sendFile(safePath);
  });

  // 6. Admin Auth Status & Bootstrap Check
  app.get('/api/admin/auth/status', (req, res) => {
    const envPasscodeConfigured = getEnvPasscode().length > 0;
    const claimed = hasClaimedAdmin();
    const setupRequired = !envPasscodeConfigured && !claimed;

    const authHeader = req.headers.authorization;
    let authenticated = false;
    let admin: { username: string; role: string } | null = null;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const tokenHash = hashToken(authHeader.slice(7).trim());
      const session = db
        .prepare(
          `SELECT admin_username, admin_role FROM admin_sessions WHERE token_hash = ? AND expires_at > ?`
        )
        .get(tokenHash, Date.now()) as { admin_username: string; admin_role: string } | undefined;
      if (session) {
        authenticated = true;
        admin = { username: session.admin_username, role: session.admin_role };
      }
    }

    res.json({
      setupRequired,
      envPasscodeConfigured,
      authenticated,
      admin,
      csrfToken: createCsrfToken(req),
    });
  });

  // 7. One-Time First-Run Admin Setup (atomically locks once claimed or when ADMIN_PASSCODE is configured)
  app.post('/api/admin/auth/setup', authLimiter, csrfProtectionMiddleware, (req, res) => {
    if (getEnvPasscode().length > 0) {
      res.status(403).json({
        error: 'Admin passcode is configured via server environment variables. Sign in directly.',
      });
      return;
    }

    const body = req.body || {};
    const username = sanitizePlainText(body.username, 40).toLowerCase();
    const email = sanitizePlainText(body.email, 120).toLowerCase();
    const password = typeof body.password === 'string' ? body.password : '';

    if (!/^[a-z0-9_.-]{3,32}$/.test(username)) {
      res.status(400).json({
        error: 'Username must be 3–32 characters using letters, numbers, dots, dashes, or underscores.',
      });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid administrator email address.' });
      return;
    }
    if (
      password.length < 10 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[0-9]/.test(password)
    ) {
      res.status(400).json({
        error: 'Password must be at least 10 characters and include uppercase, lowercase, and a number.',
      });
      return;
    }

    const passwordHash = hashPassword(password);
    const now = new Date().toISOString();

    db.exec('BEGIN IMMEDIATE');
    try {
      if (hasClaimedAdmin()) {
        db.exec('ROLLBACK');
        res.status(409).json({ error: 'Admin account has already been claimed. Please sign in.' });
        return;
      }

      db.prepare(
        `INSERT INTO admin_credentials (username, email, password_hash, role, created_at, updated_at)
         VALUES (?, ?, ?, 'super_admin', ?, ?)`
      ).run(username, email, passwordHash, now, now);

      const rawToken = generateOpaqueToken();
      const tokenHash = hashToken(rawToken);
      const expiresAt = Date.now() + 8 * 60 * 60 * 1000;

      db.prepare(
        `INSERT INTO admin_sessions (token_hash, admin_username, admin_role, ip_address, user_agent, expires_at, created_at)
         VALUES (?, ?, 'super_admin', ?, ?, ?, ?)`
      ).run(
        tokenHash,
        username,
        getClientIp(req),
        String(req.headers['user-agent'] || '').slice(0, 180),
        expiresAt,
        now
      );

      db.exec('COMMIT');

      writeAuditLog({
        actor: username,
        action: 'ADMIN_ACCOUNT_CLAIMED',
        targetType: 'admin',
        targetId: username,
        details: 'Initial admin credentials created and hashed with scrypt',
        ipAddress: getClientIp(req),
      });

      res.status(201).json({
        token: rawToken,
        admin: { username, role: 'super_admin' },
        expiresAt,
      });
    } catch {
      db.exec('ROLLBACK');
      res.status(500).json({ error: 'Unable to complete initial admin setup.' });
    }
  });

  // 8. Admin Sign In (Brute-Force Protected + Constant-Time Verification)
  app.post('/api/admin/auth/login', authLimiter, csrfProtectionMiddleware, (req, res) => {
    const body = req.body || {};
    const username = sanitizePlainText(body.username, 60).toLowerCase() || 'admin';
    const password = typeof body.password === 'string' ? body.password : '';

    const lock = checkLoginLockout(req, username);
    if (lock.locked) {
      res.setHeader('Retry-After', String(lock.retryAfterSeconds));
      res.status(429).json({
        error: `Too many failed login attempts. Try again in ${Math.ceil(lock.retryAfterSeconds / 60)} minute(s).`,
        retryAfterSeconds: lock.retryAfterSeconds,
      });
      return;
    }

    const envPasscode = getEnvPasscode();
    let valid = false;
    let resolvedUsername = username;

    if (envPasscode.length > 0) {
      valid = constantTimeEquals(password, envPasscode);
      if (valid) resolvedUsername = username || 'admin';
    } else {
      const cred = db
        .prepare('SELECT username, password_hash FROM admin_credentials WHERE username = ?')
        .get(username) as { username: string; password_hash: string } | undefined;

      if (cred && verifyPassword(password, cred.password_hash)) {
        valid = true;
        resolvedUsername = cred.username;
      }
    }

    if (!valid) {
      const status = recordFailedLogin(req, username);
      writeAuditLog({
        actor: username,
        action: 'ADMIN_LOGIN_FAILED',
        targetType: 'auth',
        details: status.locked
          ? 'Account temporarily locked after repeated failures'
          : `Invalid credentials (${status.remainingAttempts} attempt(s) remaining)`,
        ipAddress: getClientIp(req),
      });

      if (status.locked) {
        res.setHeader('Retry-After', String(status.retryAfterSeconds));
        res.status(429).json({
          error: 'Too many failed login attempts. Login temporarily locked for 15 minutes.',
          retryAfterSeconds: status.retryAfterSeconds,
        });
        return;
      }

      res.status(401).json({
        error: `Invalid credentials. ${status.remainingAttempts} attempt(s) remaining before temporary lockout.`,
      });
      return;
    }

    clearFailedLogins(req, username);
    const rawToken = generateOpaqueToken();
    const tokenHash = hashToken(rawToken);
    const expiresAt = Date.now() + 8 * 60 * 60 * 1000;
    const now = new Date().toISOString();

    db.prepare(
      `INSERT INTO admin_sessions (token_hash, admin_username, admin_role, ip_address, user_agent, expires_at, created_at)
       VALUES (?, ?, 'super_admin', ?, ?, ?, ?)`
    ).run(
      tokenHash,
      resolvedUsername,
      getClientIp(req),
      String(req.headers['user-agent'] || '').slice(0, 180),
      expiresAt,
      now
    );

    writeAuditLog({
      actor: resolvedUsername,
      action: 'ADMIN_LOGIN_SUCCESS',
      targetType: 'auth',
      details: 'Admin session issued',
      ipAddress: getClientIp(req),
    });

    res.json({
      token: rawToken,
      admin: { username: resolvedUsername, role: 'super_admin' },
      expiresAt,
    });
  });

  // 9. Admin Sign Out
  app.post('/api/admin/auth/logout', requireAdminAuth, csrfProtectionMiddleware, (req: AuthenticatedRequest, res) => {
    if (req.adminUser) {
      db.prepare('DELETE FROM admin_sessions WHERE token_hash = ?').run(req.adminUser.tokenHash);
      writeAuditLog({
        actor: req.adminUser.username,
        action: 'ADMIN_LOGOUT',
        targetType: 'auth',
        details: 'Admin signed out and session revoked',
        ipAddress: getClientIp(req),
      });
    }
    res.json({ success: true });
  });

  // 10. Admin Overview Metrics & Charts Data
  app.get('/api/admin/overview', adminApiLimiter, requireAdminAuth, (_req, res) => {
    const totalBookings = (db.prepare('SELECT COUNT(*) as c FROM bookings').get() as { c: number }).c;
    const pendingBookings = (
      db.prepare("SELECT COUNT(*) as c FROM bookings WHERE status = 'Pending'").get() as { c: number }
    ).c;
    const confirmedBookings = (
      db.prepare("SELECT COUNT(*) as c FROM bookings WHERE status = 'Confirmed'").get() as { c: number }
    ).c;
    const cancelledBookings = (
      db.prepare("SELECT COUNT(*) as c FROM bookings WHERE status = 'Cancelled'").get() as { c: number }
    ).c;

    const totalInquiries = (db.prepare('SELECT COUNT(*) as c FROM inquiries').get() as { c: number }).c;
    const newInquiries = (
      db.prepare("SELECT COUNT(*) as c FROM inquiries WHERE status = 'New'").get() as { c: number }
    ).c;

    const totalRegisteredUsers = (
      db.prepare('SELECT COUNT(*) as c FROM registered_users').get() as { c: number }
    ).c;
    const totalVehicles = (
      db.prepare('SELECT COUNT(*) as c FROM fleet_listings WHERE is_active = 1').get() as { c: number }
    ).c;

    const recentBookings = db
      .prepare(
        `SELECT id, reference_code, customer_name, customer_contact, service_type, vehicle_type,
                pickup_date, return_date, passengers, status, created_at
         FROM bookings ORDER BY id DESC LIMIT 6`
      )
      .all();

    const recentInquiries = db
      .prepare(
        `SELECT id, reference_code, name, email, subject, status, created_at
         FROM inquiries ORDER BY id DESC LIMIT 6`
      )
      .all();

    const vehicleBreakdown = db
      .prepare(
        `SELECT vehicle_type as label, COUNT(*) as count
         FROM bookings
         GROUP BY vehicle_type
         ORDER BY count DESC
         LIMIT 6`
      )
      .all();

    // Build 7-day activity series from real DB timestamps
    const dailySeries: Array<{ date: string; bookings: number; inquiries: number }> = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setUTCDate(d.getUTCDate() - i);
      const dayStr = d.toISOString().slice(0, 10);
      const bCount = (
        db.prepare('SELECT COUNT(*) as c FROM bookings WHERE substr(created_at, 1, 10) = ?').get(dayStr) as {
          c: number;
        }
      ).c;
      const iCount = (
        db.prepare('SELECT COUNT(*) as c FROM inquiries WHERE substr(created_at, 1, 10) = ?').get(dayStr) as {
          c: number;
        }
      ).c;
      dailySeries.push({ date: dayStr, bookings: bCount, inquiries: iCount });
    }

    const recentActivity = db
      .prepare(
        `SELECT id, actor, action, target_type, target_id, details, ip_address, created_at
         FROM audit_logs ORDER BY id DESC LIMIT 12`
      )
      .all();

    res.json({
      stats: {
        totalBookings,
        pendingBookings,
        confirmedBookings,
        cancelledBookings,
        totalInquiries,
        newInquiries,
        totalRegisteredUsers,
        totalVehicles,
      },
      recentBookings,
      recentInquiries,
      vehicleBreakdown,
      dailySeries,
      recentActivity,
    });
  });

  // 11. Admin Bookings Management (List, Search, Filter by Date & Status, Update Status/Notes, Export CSV)
  app.get('/api/admin/bookings', adminApiLimiter, requireAdminAuth, (req, res) => {
    const search = sanitizePlainText(req.query.q, 80).toLowerCase();
    const status = sanitizePlainText(req.query.status, 20);
    const dateFrom = sanitizePlainText(req.query.from, 20);
    const dateTo = sanitizePlainText(req.query.to, 20);

    const conditions: string[] = [];
    const params: string[] = [];

    if (status && ['Pending', 'Confirmed', 'Cancelled'].includes(status)) {
      conditions.push('status = ?');
      params.push(status);
    }
    if (dateFrom && isValidIsoDate(dateFrom)) {
      conditions.push('pickup_date >= ?');
      params.push(dateFrom);
    }
    if (dateTo && isValidIsoDate(dateTo)) {
      conditions.push('pickup_date <= ?');
      params.push(dateTo);
    }
    if (search) {
      conditions.push(
        '(LOWER(reference_code) LIKE ? OR LOWER(customer_name) LIKE ? OR LOWER(customer_contact) LIKE ? OR LOWER(service_type) LIKE ? OR LOWER(destination) LIKE ? OR LOWER(vehicle_type) LIKE ?)'
      );
      const pattern = `%${search}%`;
      params.push(pattern, pattern, pattern, pattern, pattern, pattern);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const bookings = db
      .prepare(`SELECT * FROM bookings ${whereClause} ORDER BY id DESC`)
      .all(...params);

    res.json({ bookings });
  });

  app.patch('/api/admin/bookings/:id', adminApiLimiter, requireAdminAuth, csrfProtectionMiddleware, (req: AuthenticatedRequest, res) => {
    const id = Number.parseInt(req.params.id, 10);
    if (!Number.isFinite(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid booking identifier.' });
      return;
    }

    const existing = db.prepare('SELECT id, reference_code, status, internal_notes FROM bookings WHERE id = ?').get(id) as
      | { id: number; reference_code: string; status: string; internal_notes: string }
      | undefined;

    if (!existing) {
      res.status(404).json({ error: 'Booking record not found.' });
      return;
    }

    const body = req.body || {};
    const nextStatus =
      typeof body.status === 'string' && ['Pending', 'Confirmed', 'Cancelled'].includes(body.status)
        ? body.status
        : existing.status;
    const nextNotes =
      typeof body.internalNotes === 'string'
        ? sanitizePlainText(body.internalNotes, 1000)
        : existing.internal_notes;

    const now = new Date().toISOString();
    db.prepare('UPDATE bookings SET status = ?, internal_notes = ?, updated_at = ? WHERE id = ?').run(
      nextStatus,
      nextNotes,
      now,
      id
    );

    writeAuditLog({
      actor: req.adminUser?.username || 'admin',
      action: 'BOOKING_UPDATED',
      targetType: 'booking',
      targetId: existing.reference_code,
      details: `Status: ${existing.status} -> ${nextStatus}`,
      ipAddress: getClientIp(req),
    });

    const updated = db.prepare('SELECT * FROM bookings WHERE id = ?').get(id);
    res.json({ booking: updated });
  });

  app.get('/api/admin/bookings/export', adminApiLimiter, requireAdminAuth, (req: AuthenticatedRequest, res) => {
    const status = sanitizePlainText(req.query.status, 20);
    const rows =
      status && ['Pending', 'Confirmed', 'Cancelled'].includes(status)
        ? (db.prepare('SELECT * FROM bookings WHERE status = ? ORDER BY id DESC').all(status) as Array<
            Record<string, unknown>
          >)
        : (db.prepare('SELECT * FROM bookings ORDER BY id DESC').all() as Array<Record<string, unknown>>);

    const headers = [
      'Reference',
      'Customer Name',
      'Contact',
      'Service',
      'Vehicle',
      'Pickup Location',
      'Destination',
      'Pickup Date',
      'Return Date',
      'Passengers',
      'Status',
      'Customer Notes',
      'Internal Notes',
      'Created At',
    ];

    const lines = [
      headers.map((h) => sanitizeCsvCell(h)).join(','),
      ...rows.map((r) =>
        [
          r.reference_code,
          r.customer_name,
          r.customer_contact,
          r.service_type,
          r.vehicle_type,
          r.pickup_location,
          r.destination,
          r.pickup_date,
          r.return_date,
          r.passengers,
          r.status,
          r.notes,
          r.internal_notes,
          r.created_at,
        ]
          .map((cell) => sanitizeCsvCell(cell))
          .join(',')
      ),
    ];

    writeAuditLog({
      actor: req.adminUser?.username || 'admin',
      action: 'BOOKINGS_EXPORTED',
      targetType: 'booking',
      details: `Exported ${rows.length} booking record(s) to CSV`,
      ipAddress: getClientIp(req),
    });

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="prince-royal-bookings.csv"');
    res.send(lines.join('\r\n'));
  });

  // 12. Admin Inquiries Management
  app.get('/api/admin/inquiries', adminApiLimiter, requireAdminAuth, (req, res) => {
    const search = sanitizePlainText(req.query.q, 80).toLowerCase();
    const status = sanitizePlainText(req.query.status, 20);

    const conditions: string[] = [];
    const params: string[] = [];

    if (status && ['New', 'Reviewed', 'Resolved'].includes(status)) {
      conditions.push('status = ?');
      params.push(status);
    }
    if (search) {
      conditions.push(
        '(LOWER(reference_code) LIKE ? OR LOWER(name) LIKE ? OR LOWER(email) LIKE ? OR LOWER(subject) LIKE ? OR LOWER(message) LIKE ?)'
      );
      const pattern = `%${search}%`;
      params.push(pattern, pattern, pattern, pattern, pattern);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const inquiries = db
      .prepare(`SELECT * FROM inquiries ${whereClause} ORDER BY id DESC`)
      .all(...params);

    res.json({ inquiries });
  });

  app.patch('/api/admin/inquiries/:id', adminApiLimiter, requireAdminAuth, csrfProtectionMiddleware, (req: AuthenticatedRequest, res) => {
    const id = Number.parseInt(req.params.id, 10);
    if (!Number.isFinite(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid inquiry identifier.' });
      return;
    }

    const existing = db.prepare('SELECT id, reference_code, status, internal_notes FROM inquiries WHERE id = ?').get(id) as
      | { id: number; reference_code: string; status: string; internal_notes: string }
      | undefined;

    if (!existing) {
      res.status(404).json({ error: 'Inquiry record not found.' });
      return;
    }

    const body = req.body || {};
    const nextStatus =
      typeof body.status === 'string' && ['New', 'Reviewed', 'Resolved'].includes(body.status)
        ? body.status
        : existing.status;
    const nextNotes =
      typeof body.internalNotes === 'string'
        ? sanitizePlainText(body.internalNotes, 1000)
        : existing.internal_notes;

    const now = new Date().toISOString();
    db.prepare('UPDATE inquiries SET status = ?, internal_notes = ?, updated_at = ? WHERE id = ?').run(
      nextStatus,
      nextNotes,
      now,
      id
    );

    writeAuditLog({
      actor: req.adminUser?.username || 'admin',
      action: 'INQUIRY_UPDATED',
      targetType: 'inquiry',
      targetId: existing.reference_code,
      details: `Status: ${existing.status} -> ${nextStatus}`,
      ipAddress: getClientIp(req),
    });

    const updated = db.prepare('SELECT * FROM inquiries WHERE id = ?').get(id);
    res.json({ inquiry: updated });
  });

  // 13. Admin Fleet & Rental Listings Management + Secure Image Upload
  app.get('/api/admin/fleet', adminApiLimiter, requireAdminAuth, (_req, res) => {
    const rows = db.prepare('SELECT * FROM fleet_listings ORDER BY rowid ASC').all();
    res.json({ fleet: rows });
  });

  app.patch('/api/admin/fleet/:id', adminApiLimiter, requireAdminAuth, csrfProtectionMiddleware, (req: AuthenticatedRequest, res) => {
    const id = sanitizePlainText(req.params.id, 60);
    const existing = db.prepare('SELECT * FROM fleet_listings WHERE id = ?').get(id) as
      | Record<string, unknown>
      | undefined;

    if (!existing) {
      res.status(404).json({ error: 'Fleet listing not found.' });
      return;
    }

    const body = req.body || {};
    const name = sanitizePlainText(body.name, 80) || String(existing.name);
    const exampleModels = sanitizePlainText(body.example_models, 140) || String(existing.example_models);
    const dailyRate = sanitizePlainText(body.daily_rate, 60) || String(existing.daily_rate);
    const passengers = sanitizePlainText(body.passengers, 50) || String(existing.passengers);
    const luggage = sanitizePlainText(body.luggage, 50) || String(existing.luggage);
    const description = sanitizePlainText(body.description, 400) || String(existing.description);
    const isActive = typeof body.is_active === 'boolean' ? (body.is_active ? 1 : 0) : Number(existing.is_active);

    let imageUrl = String(existing.image_url);
    if (typeof body.image_url === 'string') {
      const candidate = body.image_url.trim();
      if (/^(\/src\/assets\/images\/|\/uploads\/)[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/.test(candidate)) {
        imageUrl = candidate;
      }
    }

    const now = new Date().toISOString();
    db.prepare(
      `UPDATE fleet_listings
       SET name = ?, example_models = ?, daily_rate = ?, passengers = ?, luggage = ?,
           description = ?, image_url = ?, is_active = ?, updated_at = ?
       WHERE id = ?`
    ).run(name, exampleModels, dailyRate, passengers, luggage, description, imageUrl, isActive, now, id);

    writeAuditLog({
      actor: req.adminUser?.username || 'admin',
      action: 'FLEET_UPDATED',
      targetType: 'fleet',
      targetId: id,
      details: `Updated ${name} (${dailyRate})`,
      ipAddress: getClientIp(req),
    });

    const updated = db.prepare('SELECT * FROM fleet_listings WHERE id = ?').get(id);
    res.json({ item: updated });
  });

  app.post('/api/admin/upload', adminApiLimiter, requireAdminAuth, csrfProtectionMiddleware, (req: AuthenticatedRequest, res) => {
    try {
      const dataBase64 = typeof req.body?.dataBase64 === 'string' ? req.body.dataBase64 : '';
      const saved = saveValidatedImageUpload(dataBase64);

      writeAuditLog({
        actor: req.adminUser?.username || 'admin',
        action: 'IMAGE_UPLOADED',
        targetType: 'media',
        targetId: saved.filename,
        details: `Validated image upload (${saved.sizeBytes} bytes)`,
        ipAddress: getClientIp(req),
      });

      res.status(201).json(saved);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Image upload rejected.';
      res.status(400).json({ error: message });
    }
  });

  // 14. Admin Registered Users & Security Audit Log
  app.get('/api/admin/users', adminApiLimiter, requireAdminAuth, (_req, res) => {
    const users = db.prepare('SELECT * FROM registered_users ORDER BY id DESC').all();
    const auditLogs = db.prepare('SELECT * FROM audit_logs ORDER BY id DESC LIMIT 50').all();
    res.json({ users, auditLogs });
  });
}
