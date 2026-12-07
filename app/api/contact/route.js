import nodemailer from 'nodemailer';

/**
 * Contact form API route.
 *
 * Form submissions are emailed automatically to hello@nivarrah.com.
 *
 * Required environment variables (see .env.example):
 *   EMAIL_HOST   - SMTP host (e.g. smtp.hostinger.com / smtp.gmail.com)
 *   EMAIL_PORT   - SMTP port (e.g. 465 or 587)
 *   EMAIL_USER   - SMTP username (the sending address)
 *   EMAIL_PASS   - SMTP password / app password
 *   EMAIL_FROM   - "From" address shown to recipients (defaults to EMAIL_USER)
 *
 * The recipient is fixed to hello@nivarrah.com so every enquiry reaches
 * Nivarrah automatically without the user touching any email settings.
 */

const RECIPIENT = 'hello@nivarrah.com';

function buildTransporter() {
  const host = process.env.EMAIL_HOST;
  const port = Number(process.env.EMAIL_PORT || 587);
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!host || !user || !pass) {
    // SMTP not configured yet. Return a transporter that will surface a clear
    // error instead of failing silently in development.
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // true for 465, false for other ports
    auth: { user, pass },
  });
}

export async function POST(req) {
  try {
    const body = await req.json();

    const {
      name,
      email,
      whatsapp,
      dob,
      session,
      message,
    } = body || {};

    // Basic validation
    if (!name || !email || !whatsapp || !session || !message) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Please fill in all required fields.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const transporter = buildTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER || 'Nivarrah <hello@nivarrah.com>',
      to: RECIPIENT,
      replyTo: email,
      subject: `New session enquiry from ${name} — Nivarrah`,
      text: `
A new session enquiry was submitted on nivarrah.com.

Name: ${name}
Email: ${email}
WhatsApp: ${whatsapp}
Date of Birth: ${dob || 'Not provided'}
Session Type: ${session}

Message:
${message}

---
This message was sent automatically from the Nivarrah contact form.
Reply directly to this email to respond to ${name}.
      `.trim(),
      html: `
        <div style="font-family:Inter,system-ui,sans-serif; line-height:1.6; color:#1f2937;">
          <h2 style="color:#636c3c;">New Session Enquiry — Nivarrah</h2>
          <p>A new session enquiry was submitted on <strong>nivarrah.com</strong>.</p>
          <table style="width:100%; border-collapse:collapse; margin:16px 0;">
            <tr><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb; font-weight:600; color:#636c3c;">Name</td><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb;">${name}</td></tr>
            <tr><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb; font-weight:600; color:#636c3c;">Email</td><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb;">${email}</td></tr>
            <tr><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb; font-weight:600; color:#636c3c;">WhatsApp</td><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb;">${whatsapp}</td></tr>
            <tr><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb; font-weight:600; color:#636c3c;">Date of Birth</td><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb;">${dob || 'Not provided'}</td></tr>
            <tr><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb; font-weight:600; color:#636c3c;">Session Type</td><td style="padding:6px 8px; border-bottom:1px solid #e5e7eb;">${session}</td></tr>
          </table>
          <p style="font-weight:600; color:#636c3c; margin-bottom:8px;">Message:</p>
          <p style="background:#f8fafc; border:1px solid #e5e7eb; border-radius:6px; padding:12px 16px; white-space:pre-wrap; font-family:Inter,system-ui,sans-serif;">${message}</p>
          <hr style="border:none; border-top:1px solid #e5e7eb; margin:24px 0;" />
          <p style="font-size:0.85rem; color:#6b7280;">This message was sent automatically from the Nivarrah contact form. Reply directly to this email to respond to ${name}.</p>
        </div>
      `,
    };

    if (!transporter) {
      // SMTP not configured: record the submission and return a clear dev message.
      // In production, configure the EMAIL_* env vars so mail is delivered.
      console.warn('[contact] SMTP not configured (EMAIL_HOST/EMAIL_USER/EMAIL_PASS). Skipping mail delivery.', {
        name, email, whatsapp, dob, session,
      });
      return new Response(
        JSON.stringify({
          ok: true,
          sent: false,
          message: 'Submission received. Email delivery is not configured on the server yet — set EMAIL_HOST, EMAIL_PORT, EMAIL_USER and EMAIL_PASS to forward enquiries to hello@nivarrah.com.',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    await transporter.sendMail(mailOptions);

    return new Response(
      JSON.stringify({ ok: true, sent: true, message: 'Your message has been sent to hello@nivarrah.com.' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('[contact] API error:', err);
    return new Response(
      JSON.stringify({ ok: false, error: 'Unable to send your message right now. Please try again later.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
