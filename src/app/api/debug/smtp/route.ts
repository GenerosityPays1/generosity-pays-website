import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

/**
 * Diagnostic endpoint for SMTP configuration. NOT a long-term route — delete
 * once email sending is verified. Does not expose credential VALUES; only
 * reports which env vars are set, verifies the SMTP connection, and attempts
 * a test send to ADMIN_EMAIL (if `?send=1` is passed), returning the full
 * error on failure.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const shouldSend = url.searchParams.get('send') === '1';

  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS?.replace(/\s/g, '');
  const from = process.env.SMTP_FROM || user;
  const admin = process.env.ADMIN_EMAIL;

  const envReport = {
    SMTP_HOST: host ? `set (${host})` : 'MISSING',
    SMTP_PORT: port,
    SMTP_USER: user ? `set (${user})` : 'MISSING',
    SMTP_PASS: pass ? `set (${pass.length} chars)` : 'MISSING',
    SMTP_FROM: from ? `set (${from})` : 'using SMTP_USER as fallback',
    ADMIN_EMAIL: admin ? `set (${admin})` : 'MISSING',
    BASE_URL: process.env.BASE_URL ?? 'MISSING',
  };

  if (!host || !user || !pass) {
    return NextResponse.json({
      step: 'env',
      ok: false,
      error: 'One or more required SMTP env vars are missing',
      envReport,
    });
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  // Step 1: verify SMTP connection (handshake + auth)
  try {
    await transporter.verify();
  } catch (err) {
    return NextResponse.json({
      step: 'verify',
      ok: false,
      error: err instanceof Error ? `${err.name}: ${err.message}` : String(err),
      envReport,
    });
  }

  if (!shouldSend) {
    return NextResponse.json({
      step: 'verify',
      ok: true,
      message: 'SMTP connection and auth succeeded. Add ?send=1 to send a test email.',
      envReport,
    });
  }

  // Step 2: attempt test send
  if (!admin) {
    return NextResponse.json({
      step: 'send',
      ok: false,
      error: 'ADMIN_EMAIL is not set, nowhere to send the test to',
      envReport,
    });
  }

  try {
    const info = await transporter.sendMail({
      from,
      to: admin,
      subject: 'Generosity Pays SMTP test',
      html: '<p>This is a diagnostic test from the website. If you got this, SMTP is working.</p>',
    });
    return NextResponse.json({
      step: 'send',
      ok: true,
      messageId: info.messageId,
      response: info.response,
      accepted: info.accepted,
      rejected: info.rejected,
      envReport,
    });
  } catch (err) {
    return NextResponse.json({
      step: 'send',
      ok: false,
      error: err instanceof Error ? `${err.name}: ${err.message}` : String(err),
      envReport,
    });
  }
}
