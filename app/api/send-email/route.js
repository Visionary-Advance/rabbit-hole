// app/api/send-email/route.js
// Sends the contact form to the café's own inbox. The sender, recipients and
// email body are fixed here on the server, so the form can't be used to send
// mail anywhere else, and everything a visitor types is escaped.
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM = 'noreply@mail.visionaryadvance.com';
const TO = ['flowercorn@gmail.com'];
const LIMITS = { firstName: 100, lastName: 100, email: 254, phone: 40, message: 5000 };

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clean(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

// Removes line breaks so a value can't add lines to a subject.
function oneLine(value) {
  return value.replace(/[\r\n]+/g, ' ');
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 });
  }

  const firstName = oneLine(clean(body?.firstName, LIMITS.firstName));
  const lastName = oneLine(clean(body?.lastName, LIMITS.lastName));
  const email = oneLine(clean(body?.email, LIMITS.email));
  const phone = oneLine(clean(body?.phone, LIMITS.phone));
  const message = clean(body?.message, LIMITS.message);

  if (!firstName || !email || !message) {
    return Response.json({ error: 'Name, email and message are required' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Invalid email address' }, { status: 400 });
  }

  const name = `${firstName} ${lastName}`.trim();
  const html = `
    <div style="font-family: Arial, sans-serif; padding: 20px;">
      <h2 style="color: #059669;">New Contact Submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
      <p><strong>Message:</strong><br>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
    </div>
  `;
  const text = `New Contact Submission\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage:\n${message}\n`;

  try {
    const { data, error } = await resend.emails.send({
      from: FROM,
      to: TO,
      replyTo: email,
      subject: `New Contact Form Submission from ${name}`,
      html,
      text,
    });

    if (error) {
      console.error('Resend error:', error);
      return Response.json({ error: 'Email could not be sent' }, { status: 502 });
    }

    return Response.json({ id: data?.id });
  } catch (error) {
    console.error('API error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
