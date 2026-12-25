import { Resend } from 'resend';

const recipient = process.env.CONTACT_TO_EMAIL || 'bsrinivasan2004@gmail.com';

function failure(message, status = 400) {
  return Response.json({ success: false, message }, { status });
}

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const field = key => typeof body?.[key] === 'string' ? body[key].trim() : '';
  const name = field('name');
  const email = field('email');
  const message = field('message');

  if (!name || !email || !message) return failure('Please fill in all fields.');
  if (name.length > 100 || email.length > 254 || message.length > 4000 || /[\r\n]/.test(name)) {
    return failure('Check the length of your name, email and message.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return failure('Please enter a valid email address.');
  }

  const unavailable = 'Message could not be sent right now. Please email me directly instead.';
  if (!process.env.RESEND_API_KEY) return failure(unavailable, 503);

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { data, error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>',
      to: recipient,
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });
    if (error || !data?.id) return failure(unavailable, 502);
    return Response.json({ success: true, message: 'Thanks for getting in touch. Your message was sent.' });
  } catch {
    return failure(unavailable, 502);
  }
}
