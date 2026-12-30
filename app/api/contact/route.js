import nodemailer from 'nodemailer';

/**
 * Contact form API route.
 *
 * SMTP configuration:
 *   EMAIL_HOST - SMTP host (for Gmail use smtp.gmail.com)
 *   EMAIL_PORT - SMTP port (465 for SSL or 587 for STARTTLS)
 *   EMAIL_USER - SMTP login / sender address
 *   EMAIL_PASS - SMTP password or Gmail app password
 *   EMAIL_FROM - optional sender name/address
 *   EMAIL_TO   - optional destination inbox
 */

const DEFAULT_RECIPIENT = 'Info.nivarrah@gmail.com';

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function buildTransporter() {
  const host = process.env.EMAIL_HOST?.trim();
  const port = Number(process.env.EMAIL_PORT || 587);
  const user = process.env.EMAIL_USER?.trim();
  const configuredPass = process.env.EMAIL_PASS?.trim();

  if (!host || !user || !configuredPass) return null;

  // Google displays app passwords in groups; remove those separators before SMTP auth.
  const pass = host.toLowerCase() === 'smtp.gmail.com'
    ? configuredPass.replace(/\s/g, '')
    : configuredPass;

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user, pass },
    connectionTimeout: 15_000,
    greetingTimeout: 15_000,
    socketTimeout: 20_000,
  });
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, whatsapp, dob, session, message } = body || {};

    if (!name?.trim() || !email?.trim() || !whatsapp?.trim() || !session?.trim() || !message?.trim()) {
      return new Response(
        JSON.stringify({ ok: false, sent: false, error: 'Please fill in all required fields.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return new Response(
        JSON.stringify({ ok: false, sent: false, error: 'Please enter a valid email address.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const transporter = buildTransporter();
    if (!transporter) {
      console.error('[contact] SMTP is not configured. Set EMAIL_HOST, EMAIL_PORT, EMAIL_USER and EMAIL_PASS.');
      return new Response(
        JSON.stringify({
          ok: false,
          sent: false,
          error: 'Email delivery is not configured on the server yet.',
        }),
        { status: 503, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeWhatsapp = escapeHtml(whatsapp.trim());
    const safeDob = escapeHtml(dob?.trim() || 'Not provided');
    const safeSession = escapeHtml(session.trim());
    const safeMessage = escapeHtml(message.trim());
    const recipient = process.env.EMAIL_TO?.trim() || DEFAULT_RECIPIENT;
    const sender = process.env.EMAIL_FROM?.trim() || process.env.EMAIL_USER;

    const mailOptions = {
      from: sender,
      to: recipient,
      replyTo: email.trim(),
      subject: `New session enquiry from ${name.trim()} — Nivarrah`,
      text: `A new session enquiry was submitted on nivarrah.com.\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nWhatsApp: ${whatsapp.trim()}\nDate of Birth: ${dob?.trim() || 'Not provided'}\nSession Type: ${session.trim()}\n\nMessage:\n${message.trim()}\n\n---\nReply directly to this email to respond to ${name.trim()}.`,
      html: `
        <div style="font-family:Inter,system-ui,sans-serif; line-height:1.6; color:#1f2937;">
          <h2 style="color:#636c3c;">New Session Enquiry — Nivarrah</h2>
          <p>A new session enquiry was submitted on <strong>nivarrah.com</strong>.</p>
          <table style="width:100%; border-collapse:collapse; margin:16px 0;">
            <tr><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb; font-weight:600; color:#636c3c;">Name</td><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb;">${safeName}</td></tr>
            <tr><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb; font-weight:600; color:#636c3c;">Email</td><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb;">${safeEmail}</td></tr>
            <tr><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb; font-weight:600; color:#636c3c;">WhatsApp</td><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb;">${safeWhatsapp}</td></tr>
            <tr><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb; font-weight:600; color:#636c3c;">Date of Birth</td><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb;">${safeDob}</td></tr>
            <tr><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb; font-weight:600; color:#636c3c;">Session Type</td><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb;">${safeSession}</td></tr>
          </table>
          <p style="font-weight:600; color:#636c3c; margin-bottom:8px;">Message:</p>
          <p style="background:#f8fafc; border:1px solid #e5e7eb; border-radius:6px; padding:12px 16px; white-space:pre-wrap;">${safeMessage}</p>
          <hr style="border:none; border-top:1px solid #e5e7eb; margin:24px 0;" />
          <p style="font-size:0.85rem; color:#6b7280;">Reply directly to this email to respond to ${safeName}.</p>
        </div>
      `,
    };

    await transporter.verify();
    const result = await transporter.sendMail(mailOptions);

    return new Response(
      JSON.stringify({
        ok: true,
        sent: true,
        message: `Your message has been sent to ${recipient}.`,
        messageId: result.messageId,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('[contact] SMTP send failed:', {
      code: err?.code,
      command: err?.command,
      response: err?.response,
      message: err?.message,
    });

    return new Response(
      JSON.stringify({
        ok: false,
        sent: false,
        error: 'Unable to send your message right now. Please try again later.',
      }),
      { status: 502, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
