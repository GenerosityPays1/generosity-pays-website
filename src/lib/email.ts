import nodemailer from 'nodemailer';

let transporter: nodemailer.Transporter | null = null;

function getTransporter(): nodemailer.Transporter | null {
  if (transporter) return transporter;

  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS?.replace(/\s/g, '');

  if (!host || !user || !pass) {
    console.warn('SMTP not configured — missing', !host ? 'SMTP_HOST' : '', !user ? 'SMTP_USER' : '', !pass ? 'SMTP_PASS' : '');
    return null;
  }

  transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  return transporter;
}

async function sendEmail(to: string, subject: string, html: string): Promise<boolean> {
  const t = getTransporter();
  if (!t) return false;

  const from = process.env.SMTP_FROM || process.env.SMTP_USER;

  try {
    await t.sendMail({ from, to, subject, html });
    return true;
  } catch (err) {
    console.error('Failed to send email:', err instanceof Error ? err.message : err);
    return false;
  }
}

/* ──────────────────────────────────────────────────────────────
   Branded email template — matches the v3 site look.
   Dark header, warm amber accent, serif title, mono eyebrow.
   ────────────────────────────────────────────────────────────── */

type Field = { label: string; value: string | null | undefined };

function fieldsRows(fields: Field[]): string {
  return fields
    .filter((f) => f.value !== null && f.value !== undefined && String(f.value).trim() !== '')
    .map(
      (f) => `
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid #EDE5DB;width:38%;vertical-align:top;color:#6B6259;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,sans-serif;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;font-weight:500;">${escapeHtml(f.label)}</td>
        <td style="padding:10px 0;border-bottom:1px solid #EDE5DB;color:#1A1714;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,sans-serif;font-size:15px;line-height:1.5;">${escapeHtml(String(f.value))}</td>
      </tr>`
    )
    .join('');
}

function emailShell(args: {
  eyebrow: string;       // e.g. "GENEROSITY PAYS · NEW LEAD"
  title: string;         // e.g. "New fee-analysis request from Isabel R."
  intro?: string;        // optional 1-line intro
  fields: Field[];
  bodyHtml?: string;     // extra block (e.g. a quoted message)
  ctaLabel?: string;
  ctaHref?: string;
}): string {
  const base = process.env.BASE_URL || '';
  const cta =
    args.ctaLabel && args.ctaHref
      ? `
        <tr><td style="padding:28px 0 8px 0;">
          <a href="${args.ctaHref}" style="display:inline-block;background:#E8A95A;color:#0A0906;padding:14px 26px;border-radius:999px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,sans-serif;font-size:13px;font-weight:600;text-decoration:none;letter-spacing:0.02em;">${escapeHtml(args.ctaLabel)}</a>
        </td></tr>`
      : '';

  return `<!doctype html>
<html lang="en">
<body style="margin:0;padding:0;background:#F5F0E6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,sans-serif;color:#1A1714;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F5F0E6;padding:32px 0;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border-radius:4px;overflow:hidden;box-shadow:0 20px 40px -20px rgba(0,0,0,0.12);">

        <!-- Dark header strip -->
        <tr><td style="background:#0A0906;padding:22px 32px;">
          <table role="presentation" width="100%"><tr>
            <td style="color:#F5F0E6;font-size:15px;font-weight:600;letter-spacing:-0.01em;">
              Generosity<span style="color:#E8A95A;">.</span>Pays
            </td>
            <td align="right" style="color:#E8A95A;font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:10.5px;letter-spacing:0.18em;text-transform:uppercase;">
              ${escapeHtml(args.eyebrow)}
            </td>
          </tr></table>
        </td></tr>

        <!-- Title -->
        <tr><td style="padding:32px 32px 8px 32px;">
          <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;font-size:28px;line-height:1.15;color:#1A1714;letter-spacing:-0.01em;">
            ${escapeHtml(args.title)}
          </h1>
          ${args.intro ? `<p style="margin:12px 0 0 0;font-size:15.5px;line-height:1.6;color:#4A4339;">${escapeHtml(args.intro)}</p>` : ''}
        </td></tr>

        <!-- Fields table -->
        <tr><td style="padding:16px 32px 8px 32px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #EDE5DB;">
            ${fieldsRows(args.fields)}
          </table>
        </td></tr>

        ${args.bodyHtml ? `<tr><td style="padding:12px 32px;">${args.bodyHtml}</td></tr>` : ''}

        <!-- CTA -->
        ${cta ? `<tr><td style="padding:0 32px;">${cta}</td></tr>` : ''}

        <!-- Footer -->
        <tr><td style="padding:24px 32px 30px 32px;border-top:1px solid #EDE5DB;color:#9C9083;font-size:12px;font-family:ui-monospace,SF Mono,Menlo,monospace;letter-spacing:0.1em;text-transform:uppercase;">
          Admin Dashboard · <a href="${base}/admin" style="color:#A8893F;text-decoration:none;">${base.replace(/^https?:\/\//, '') || 'generositypays.com/admin'}</a>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

/* ──────────────────────────────────────────────────────────────
   Public API — form notification helpers
   All are fire-and-forget: they never throw up the request.
   ────────────────────────────────────────────────────────────── */

export interface LeadNotification {
  name: string;
  email: string;
  leadType: string;         // "fee_analysis" | "consultation" | "calculator"
  businessName?: string | null;
  phone?: string | null;
  monthlyVolume?: string | number | null;
  statementFilename?: string | null;

  // Calculator-specific
  currentRate?: number | null;
  avgTransaction?: number | null;
  monthlyTransactions?: number | null;
  estimatedMonthlySavings?: number | null;
  estimatedAnnualSavings?: number | null;
  charityImpact?: number | null;
  notes?: string | null;
}

const LEAD_TYPE_LABELS: Record<string, string> = {
  fee_analysis: 'Fee Analysis',
  calculator: 'Savings Calculator',
  consultation: 'Consultation',
};

function money(n: number | null | undefined): string | null {
  if (n === null || n === undefined) return null;
  return `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export async function notifyNewLead(
  nameOrPayload: string | LeadNotification,
  leadType?: string,
  email?: string
): Promise<boolean> {
  // Back-compat: old call signature was (name, leadType, email)
  const p: LeadNotification =
    typeof nameOrPayload === 'string'
      ? { name: nameOrPayload, leadType: leadType ?? 'consultation', email: email ?? '' }
      : nameOrPayload;

  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) {
    console.warn('ADMIN_EMAIL not set — skipping lead notification');
    return false;
  }

  const typeLabel = LEAD_TYPE_LABELS[p.leadType] ?? 'Consultation';
  const base = process.env.BASE_URL || '';

  const fields: Field[] = [
    { label: 'Name', value: p.name },
    { label: 'Email', value: p.email },
    { label: 'Business', value: p.businessName },
    { label: 'Phone', value: p.phone },
    { label: 'Request type', value: typeLabel },
    { label: 'Monthly volume', value: p.monthlyVolume == null ? null : String(p.monthlyVolume) },
    { label: 'Statement', value: p.statementFilename },
    { label: 'Current rate', value: p.currentRate == null ? null : `${p.currentRate.toFixed(2)}%` },
    { label: 'Avg transaction', value: money(p.avgTransaction ?? null) },
    { label: 'Monthly transactions', value: p.monthlyTransactions == null ? null : String(p.monthlyTransactions) },
    { label: 'Est. monthly savings', value: money(p.estimatedMonthlySavings ?? null) },
    { label: 'Est. annual savings', value: money(p.estimatedAnnualSavings ?? null) },
    { label: 'Give-back impact', value: money(p.charityImpact ?? null) },
  ];

  const bodyHtml = p.notes
    ? `<div style="margin-top:12px;border-left:3px solid #E8A95A;padding:12px 14px;background:#FAF8F6;color:#4A4339;font-size:14.5px;line-height:1.6;">${escapeHtml(p.notes)}</div>`
    : undefined;

  try {
    return await sendEmail(
      adminEmail,
      `New ${typeLabel} Lead: ${p.name}${p.businessName ? ` (${p.businessName})` : ''}`,
      emailShell({
        eyebrow: `GENEROSITY PAYS · NEW ${typeLabel.toUpperCase()} LEAD`,
        title: `New ${typeLabel.toLowerCase()} request from ${p.name}`,
        intro: p.estimatedMonthlySavings
          ? `Calculator surfaced an estimated ${money(p.estimatedMonthlySavings)} in monthly savings. Follow up fast.`
          : 'A fresh lead just came in. Full details below.',
        fields,
        bodyHtml,
        ctaLabel: 'Open in admin',
        ctaHref: `${base}/admin/leads`,
      })
    );
  } catch (err) {
    console.error('notifyNewLead email failed:', err instanceof Error ? err.message : err);
    return false;
  }
}

export interface ContactNotification {
  name: string;
  email: string;
  message: string;
  businessName?: string | null;
  phone?: string | null;
}

export function notifyNewContact(
  nameOrPayload: string | ContactNotification,
  email?: string,
  message?: string
): void {
  const p: ContactNotification =
    typeof nameOrPayload === 'string'
      ? { name: nameOrPayload, email: email ?? '', message: message ?? '' }
      : nameOrPayload;

  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) return;

  const base = process.env.BASE_URL || '';

  const fields: Field[] = [
    { label: 'Name', value: p.name },
    { label: 'Email', value: p.email },
    { label: 'Business', value: p.businessName },
    { label: 'Phone', value: p.phone },
  ];

  const bodyHtml = `
    <div style="margin-top:6px;">
      <div style="color:#6B6259;font-family:ui-monospace,SF Mono,Menlo,monospace;font-size:10.5px;letter-spacing:0.18em;text-transform:uppercase;margin-bottom:8px;">Message</div>
      <div style="border-left:3px solid #E8A95A;padding:14px 16px;background:#FAF8F6;color:#1A1714;font-size:15px;line-height:1.65;white-space:pre-wrap;">${escapeHtml(p.message)}</div>
    </div>`;

  sendEmail(
    adminEmail,
    `New Contact Message from ${p.name}${p.businessName ? ` (${p.businessName})` : ''}`,
    emailShell({
      eyebrow: 'GENEROSITY PAYS · NEW CONTACT',
      title: `New message from ${p.name}`,
      fields,
      bodyHtml,
      ctaLabel: 'Open in admin',
      ctaHref: `${base}/admin/contacts`,
    })
  ).catch(() => {});
}

export interface VolunteerNotification {
  name: string;
  email: string;
  phone?: string | null;
  availability?: string | null;
  experience?: string | null;
  notes?: string | null;
}

export function notifyNewVolunteer(
  nameOrPayload: string | VolunteerNotification,
  email?: string
): void {
  const p: VolunteerNotification =
    typeof nameOrPayload === 'string'
      ? { name: nameOrPayload, email: email ?? '' }
      : nameOrPayload;

  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) return;

  const base = process.env.BASE_URL || '';

  const fields: Field[] = [
    { label: 'Name', value: p.name },
    { label: 'Email', value: p.email },
    { label: 'Phone', value: p.phone },
    { label: 'Availability', value: p.availability },
    { label: 'Experience', value: p.experience },
  ];

  const bodyHtml = p.notes
    ? `<div style="margin-top:12px;border-left:3px solid #E8A95A;padding:12px 14px;background:#FAF8F6;color:#4A4339;font-size:14.5px;line-height:1.6;">${escapeHtml(p.notes)}</div>`
    : undefined;

  sendEmail(
    adminEmail,
    `New Relay For Life Volunteer: ${p.name}`,
    emailShell({
      eyebrow: 'GENEROSITY PAYS · NEW VOLUNTEER',
      title: `${p.name} signed up to volunteer`,
      intro: 'A new Relay For Life volunteer just signed up. Reach out before the event.',
      fields,
      bodyHtml,
      ctaLabel: 'Open in admin',
      ctaHref: `${base}/admin/volunteers`,
    })
  ).catch(() => {});
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
