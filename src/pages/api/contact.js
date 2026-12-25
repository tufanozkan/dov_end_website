import nodemailer from 'nodemailer';

// In-memory sliding window IP rate limiter (5 requests / 15 minutes)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipRequests = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  // Prevent unbounded memory growth on long-running Node.js processes
  if (ipRequests.size > 1000) {
    for (const [key, list] of ipRequests.entries()) {
      const active = list.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (active.length === 0) {
        ipRequests.delete(key);
      } else {
        ipRequests.set(key, active);
      }
    }
  }
  const timestamps = (ipRequests.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

// Prevent email header injection
function cleanLine(str = '') {
  return String(str).replace(/[\r\n]+/g, ' ').trim();
}

// Escape HTML entities for safe branded email template
function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isOriginAllowed(origin) {
  if (!origin) return true; // same-origin or server-side call
  const allowed = (
    process.env.ALLOWED_ORIGINS ||
    'https://dov.com.tr,https://www.dov.com.tr,http://localhost:3000'
  )
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return allowed.includes(origin);
}

async function verifyTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // gracefully disabled if not configured
  if (!token) return false;

  try {
    const formData = new URLSearchParams();
    formData.append('secret', secret);
    formData.append('response', token);
    if (ip) formData.append('remoteip', ip);

    const resp = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: formData,
    });
    if (!resp.ok) return false;
    const data = await resp.json();
    return Boolean(data.success);
  } catch (err) {
    console.error('[DOV Turnstile Verification Error]:', err?.message || err);
    return false;
  }
}

export default async function handler(req, res) {
  const origin = req.headers.origin;
  if (!isOriginAllowed(origin)) {
    return res.status(403).json({ error: 'İzin verilmeyen kaynak (Origin).' });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Yalnızca POST istekleri kabul edilir.' });
  }

  const clientIp =
    (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(clientIp)) {
    return res
      .status(429)
      .json({ error: 'Çok fazla istek gönderdiniz. Lütfen 15 dakika sonra tekrar deneyin.' });
  }

  const {
    name = '',
    company = '',
    email = '',
    phone = '',
    subject = '',
    message = '',
    kvkkAccepted = false,
    website = '',
    turnstileToken = '',
  } = req.body || {};

  // Honeypot bot trap — silently return success to fool bots
  if (String(website).trim().length > 0) {
    return res.status(200).json({ ok: true });
  }

  // Server-side validation
  const cleanName = cleanLine(name);
  const cleanCompany = cleanLine(company);
  const cleanEmail = cleanLine(email);
  const cleanPhone = cleanLine(phone);
  const cleanSubject = cleanLine(subject);
  const cleanMessage = String(message).trim();

  if (cleanName.length < 2 || cleanName.length > 100) {
    return res.status(400).json({ error: 'Ad Soyad 2 ile 100 karakter arasında olmalıdır.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || cleanEmail.length > 254) {
    return res.status(400).json({ error: 'Geçerli bir e-posta adresi giriniz.' });
  }
  if (cleanSubject.length < 2 || cleanSubject.length > 200) {
    return res.status(400).json({ error: 'Konu 2 ile 200 karakter arasında olmalıdır.' });
  }
  if (cleanMessage.length < 10 || cleanMessage.length > 5000) {
    return res.status(400).json({ error: 'Mesaj 10 ile 5000 karakter arasında olmalıdır.' });
  }
  if (!kvkkAccepted) {
    return res.status(400).json({ error: 'KVKK onayı zorunludur.' });
  }

  const turnstileOk = await verifyTurnstile(turnstileToken, clientIp);
  if (!turnstileOk) {
    return res.status(400).json({ error: 'Güvenlik doğrulaması başarısız oldu.' });
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpPort = parseInt(process.env.SMTP_PORT || '465', 10);
  const smtpSecure = String(process.env.SMTP_SECURE || 'true') === 'true';
  const toEmail = process.env.CONTACT_TO_EMAIL || 'info@dov.com.tr';
  const fromName = process.env.CONTACT_FROM_NAME || 'DOV Endüstriyel Web İletişim';

  if (!smtpHost || !smtpUser || !smtpPass) {
    return res.status(503).json({
      error:
        'E-posta gönderim servisi şu anda geçici olarak kullanılamıyor. Lütfen doğrudan info@dov.com.tr adresinden ulaşın.',
    });
  }

  const htmlBody = `
    <div style="font-family: Inter, Arial, sans-serif; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
      <div style="background: #0B2545; padding: 24px 28px; color: #ffffff;">
        <h2 style="margin: 0; font-size: 20px;">DOV Endüstriyel — Yeni Web İletişim Talebi</h2>
        <p style="margin: 6px 0 0; color: #00A884; font-size: 13px;">www.dov.com.tr İletişim &amp; Teklif Formu</p>
      </div>
      <div style="padding: 24px 28px; background: #ffffff; color: #0B2545; font-size: 14px; line-height: 1.6;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
          <tr><td style="padding: 6px 0; color: #64748b; width: 130px;"><strong>Ad Soyad:</strong></td><td>${escapeHtml(cleanName)}</td></tr>
          ${cleanCompany ? `<tr><td style="padding: 6px 0; color: #64748b;"><strong>Firma:</strong></td><td>${escapeHtml(cleanCompany)}</td></tr>` : ''}
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>E-posta:</strong></td><td><a href="mailto:${escapeHtml(cleanEmail)}" style="color: #00856A;">${escapeHtml(cleanEmail)}</a></td></tr>
          ${cleanPhone ? `<tr><td style="padding: 6px 0; color: #64748b;"><strong>Telefon:</strong></td><td>${escapeHtml(cleanPhone)}</td></tr>` : ''}
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Konu:</strong></td><td><strong>${escapeHtml(cleanSubject)}</strong></td></tr>
        </table>
        <div style="background: #F4F7FA; border-left: 4px solid #F2741F; padding: 16px; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(cleanMessage)}</div>
      </div>
      <div style="background: #F4F7FA; padding: 14px 28px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0;">
        Bu mesaj web sitesi iletişim formu üzerinden KVKK onayı ile gönderilmiştir. Yanıtlamak için doğrudan "Yanıtla (Reply)" butonunu kullanabilirsiniz.
      </div>
    </div>
  `;

  const mailOptions = {
    from: `"${cleanLine(fromName)}" <${smtpUser}>`,
    to: toEmail,
    replyTo: `"${cleanName}" <${cleanEmail}>`,
    subject: `[DOV Web] ${cleanSubject}`,
    text: `Ad Soyad: ${cleanName}\nFirma: ${cleanCompany || '-'}\nE-posta: ${cleanEmail}\nTelefon: ${cleanPhone || '-'}\nKonu: ${cleanSubject}\n\nMesaj:\n${cleanMessage}`,
    html: htmlBody,
  };

  // Automatic mail.* -> smtp.* fallback host support
  const hostsToTry = [smtpHost];
  if (smtpHost.startsWith('mail.')) {
    hostsToTry.push(smtpHost.replace(/^mail\./, 'smtp.'));
  }

  let lastError = null;
  for (const host of hostsToTry) {
    try {
      const transporter = nodemailer.createTransport({
        host,
        port: smtpPort,
        secure: smtpSecure,
        auth: { user: smtpUser, pass: smtpPass },
        connectionTimeout: 10000,
      });
      await transporter.sendMail(mailOptions);
      return res.status(200).json({ ok: true });
    } catch (err) {
      lastError = err;
    }
  }

  console.error('[DOV Contact API Error]:', lastError?.message || lastError);
  return res.status(500).json({
    error: 'E-posta gönderimi sırasında sunucu hatası oluştu. Lütfen daha sonra tekrar deneyin.',
  });
}
