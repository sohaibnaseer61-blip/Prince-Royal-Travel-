import nodemailer from 'nodemailer';

const DEFAULT_NOTIFICATION_EMAIL = 'Mrtasleem786@gmail.com';
const WHATSAPP_DIGITS = '37493365598';

export interface NotificationResult {
  emailRecipient: string;
  emailSent: boolean;
  provider: 'resend' | 'smtp' | 'pending_config';
  whatsappUrl: string;
  mailtoUrl: string;
}

export function getNotificationEmail(): string {
  const configured = (process.env.NOTIFICATION_EMAIL || '').trim();
  return configured || DEFAULT_NOTIFICATION_EMAIL;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function sendViaResend(params: {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}): Promise<boolean> {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey) return false;

  const fromAddress =
    (process.env.SMTP_FROM || process.env.SMTP_USER || '').trim() ||
    'Prince Royal Travel <onboarding@resend.dev>';

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [params.to],
        reply_to: params.replyTo || undefined,
        subject: params.subject,
        text: params.text,
        html: params.html,
      }),
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

async function sendViaSmtp(params: {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}): Promise<boolean> {
  const user = (process.env.SMTP_USER || '').trim();
  const pass = (process.env.SMTP_PASS || '').trim();
  if (!user || !pass) return false;

  const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const port = Number.parseInt(process.env.SMTP_PORT || '465', 10) || 465;
  const from = (process.env.SMTP_FROM || `Prince Royal Travel <${user}>`).trim();

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 6000,
    });

    await transporter.sendMail({
      from,
      to: params.to,
      replyTo: params.replyTo || undefined,
      subject: params.subject,
      text: params.text,
      html: params.html,
    });
    return true;
  } catch {
    return false;
  }
}

async function dispatchNotificationEmail(params: {
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}): Promise<{ emailRecipient: string; emailSent: boolean; provider: 'resend' | 'smtp' | 'pending_config' }> {
  const emailRecipient = getNotificationEmail();

  if ((process.env.RESEND_API_KEY || '').trim()) {
    const ok = await sendViaResend({ to: emailRecipient, ...params });
    if (ok) return { emailRecipient, emailSent: true, provider: 'resend' };
  }

  if ((process.env.SMTP_USER || '').trim() && (process.env.SMTP_PASS || '').trim()) {
    const ok = await sendViaSmtp({ to: emailRecipient, ...params });
    if (ok) return { emailRecipient, emailSent: true, provider: 'smtp' };
  }

  return { emailRecipient, emailSent: false, provider: 'pending_config' };
}

export async function notifyNewBooking(booking: {
  referenceCode: string;
  customerName: string;
  customerContact: string;
  serviceType: string;
  vehicleType: string;
  pickupLocation: string;
  destination: string;
  pickupDate: string;
  pickupTime?: string;
  returnDate: string;
  passengers: string;
  preferredCurrency?: string;
  paymentMethod?: string;
  notes: string;
}): Promise<NotificationResult> {
  const emailRecipient = getNotificationEmail();
  const currency = booking.preferredCurrency || 'USD';
  const paymentMethod = booking.paymentMethod || 'Pay on Arrival (Yerevan Desk)';
  const scheduleStr = booking.pickupTime
    ? `${booking.pickupDate} (${booking.pickupTime}) to ${booking.returnDate}`
    : `${booking.pickupDate} to ${booking.returnDate}`;

  const subject = `[Prince Royal Travel] New Booking ${booking.referenceCode} — ${booking.serviceType}`;

  const text = [
    `New Website Booking Notification`,
    `Reference: ${booking.referenceCode}`,
    `Customer: ${booking.customerName}`,
    `Contact: ${booking.customerContact}`,
    `Service: ${booking.serviceType}`,
    `Vehicle: ${booking.vehicleType}`,
    `Pickup: ${booking.pickupLocation}`,
    `Destination: ${booking.destination}`,
    `Dates & Time: ${scheduleStr}`,
    `Passengers: ${booking.passengers}`,
    `Preferred Currency: ${currency}`,
    `Payment Preference: ${paymentMethod}`,
    `Notes: ${booking.notes || 'None'}`,
    ``,
    `Location: Yerevan, Armenia`,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; color: #071B3A; max-width: 600px; border: 1px solid #C9A24A; border-radius: 12px; overflow: hidden;">
      <div style="background: #071B3A; color: #ffffff; padding: 18px 24px;">
        <h2 style="margin: 0; color: #C9A24A;">Prince Royal Travel Rental LLC</h2>
        <p style="margin: 4px 0 0; font-size: 13px;">New Booking Request · ${escapeHtml(booking.referenceCode)}</p>
      </div>
      <div style="padding: 20px 24px; font-size: 14px; line-height: 1.6;">
        <p><strong>Customer:</strong> ${escapeHtml(booking.customerName)}</p>
        <p><strong>Contact:</strong> ${escapeHtml(booking.customerContact)}</p>
        <p><strong>Service:</strong> ${escapeHtml(booking.serviceType)}</p>
        <p><strong>Vehicle:</strong> ${escapeHtml(booking.vehicleType)}</p>
        <p><strong>Pickup:</strong> ${escapeHtml(booking.pickupLocation)}</p>
        <p><strong>Destination:</strong> ${escapeHtml(booking.destination)}</p>
        <p><strong>Schedule:</strong> ${escapeHtml(scheduleStr)}</p>
        <p><strong>Passengers:</strong> ${escapeHtml(booking.passengers)}</p>
        <p><strong>Currency &amp; Payment:</strong> ${escapeHtml(currency)} · ${escapeHtml(paymentMethod)}</p>
        <p><strong>Notes:</strong> ${escapeHtml(booking.notes || 'None')}</p>
      </div>
    </div>
  `;

  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.customerContact)
    ? booking.customerContact
    : undefined;

  const emailResult = await dispatchNotificationEmail({ replyTo, subject, text, html });

  const waText = [
    `Hello Prince Royal Travel Rental LLC, New Booking Request:`,
    `Ref: ${booking.referenceCode}`,
    `Name: ${booking.customerName}`,
    `Contact: ${booking.customerContact}`,
    `Service: ${booking.serviceType}`,
    `Vehicle: ${booking.vehicleType}`,
    `Pickup: ${booking.pickupLocation}`,
    `Destination: ${booking.destination}`,
    `Schedule: ${scheduleStr}`,
    `Passengers: ${booking.passengers}`,
    `Currency: ${currency} | Payment: ${paymentMethod}`,
    booking.notes ? `Notes: ${booking.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return {
    ...emailResult,
    whatsappUrl: `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(waText)}`,
    mailtoUrl: `mailto:${encodeURIComponent(emailRecipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`,
  };
}

export async function notifyNewInquiry(inquiry: {
  referenceCode: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}): Promise<NotificationResult> {
  const emailRecipient = getNotificationEmail();
  const mailSubject = `[Prince Royal Travel] New Inquiry ${inquiry.referenceCode} — ${inquiry.subject}`;

  const text = [
    `New Website Inquiry Notification`,
    `Reference: ${inquiry.referenceCode}`,
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Phone / WhatsApp: ${inquiry.phone || 'Not provided'}`,
    `Subject: ${inquiry.subject}`,
    `Message:`,
    inquiry.message,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; color: #081226; max-width: 600px; border: 1px solid #C59B43; border-radius: 12px; overflow: hidden;">
      <div style="background: #081936; color: #ffffff; padding: 18px 24px;">
        <h2 style="margin: 0; color: #DFBA69;">Prince Royal Travel Rental LLC</h2>
        <p style="margin: 4px 0 0; font-size: 13px;">New Customer Inquiry · ${escapeHtml(inquiry.referenceCode)}</p>
      </div>
      <div style="padding: 20px 24px; font-size: 14px; line-height: 1.6;">
        <p><strong>Name:</strong> ${escapeHtml(inquiry.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(inquiry.email)}</p>
        <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(inquiry.phone || 'Not provided')}</p>
        <p><strong>Subject:</strong> ${escapeHtml(inquiry.subject)}</p>
        <p><strong>Message:</strong><br/>${escapeHtml(inquiry.message)}</p>
      </div>
    </div>
  `;

  const emailResult = await dispatchNotificationEmail({
    replyTo: inquiry.email,
    subject: mailSubject,
    text,
    html,
  });

  const waText = [
    `Hello Prince Royal Travel, New Customer Inquiry:`,
    `Ref: ${inquiry.referenceCode}`,
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    inquiry.phone ? `Phone: ${inquiry.phone}` : '',
    `Subject: ${inquiry.subject}`,
    `Message: ${inquiry.message}`,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    ...emailResult,
    whatsappUrl: `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(waText)}`,
    mailtoUrl: `mailto:${encodeURIComponent(emailRecipient)}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(text)}`,
  };
}

export async function sendPasswordResetCodeEmail(params: {
  to: string;
  code: string;
}): Promise<{ emailSent: boolean; provider: 'resend' | 'smtp' | 'pending_config' }> {
  const subject = '[Prince Royal Travel Admin] Password Reset Verification Code';
  const safeEmail = escapeHtml(params.to);
  const safeCode = escapeHtml(params.code);

  const text = [
    'Prince Royal Travel Rental LLC — Admin Password Reset',
    '',
    `Account: ${params.to}`,
    `Verification Code: ${params.code}`,
    '',
    'This code expires in 15 minutes. If you did not request a password reset, ignore this message.',
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; color: #081226; max-width: 520px; border: 1px solid #C59B43; border-radius: 12px; overflow: hidden;">
      <div style="background: #081936; color: #ffffff; padding: 18px 24px;">
        <h2 style="margin: 0; color: #DFBA69;">Prince Royal Travel Admin</h2>
        <p style="margin: 4px 0 0; font-size: 13px;">Password Reset Verification</p>
      </div>
      <div style="padding: 22px 24px; font-size: 14px; line-height: 1.6;">
        <p>A password reset was requested for <strong>${safeEmail}</strong>.</p>
        <p style="margin: 18px 0; font-size: 26px; font-weight: bold; letter-spacing: 6px; color: #081936; background: #EAF5FF; padding: 14px 18px; border-radius: 8px; text-align: center;">
          ${safeCode}
        </p>
        <p style="font-size: 12px; color: #475569;">This verification code expires in 15 minutes.</p>
      </div>
    </div>
  `;

  if ((process.env.RESEND_API_KEY || '').trim()) {
    const ok = await sendViaResend({ to: params.to, subject, text, html });
    if (ok) return { emailSent: true, provider: 'resend' };
  }

  if ((process.env.SMTP_USER || '').trim() && (process.env.SMTP_PASS || '').trim()) {
    const ok = await sendViaSmtp({ to: params.to, subject, text, html });
    if (ok) return { emailSent: true, provider: 'smtp' };
  }

  return { emailSent: false, provider: 'pending_config' };
}

