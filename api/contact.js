// Emails contact form entries through Resend (https://resend.com).
// Vercel environment variables:
//   RESEND_API_KEY  required; without it the form falls back to the visitor's email app
//   CONTACT_TO      where entries go (default hello@redowl.studio)
//   CONTACT_FROM    sender on a domain verified in Resend
const reply = (status, error) => Response.json(error ? { error } : { ok: true }, { status });
const clean = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const line = (value, max) => clean(value, max).replace(/[\r\n]+/g, ' ');

export async function POST(request) {
  const origin = request.headers.get('origin');
  if (origin && URL.parse(origin)?.host !== new URL(request.url).host) return reply(403, 'forbidden');

  let data;
  try {
    data = await request.json();
  } catch {
    return reply(400, 'invalid');
  }
  if (!data || typeof data !== 'object') return reply(400, 'invalid');
  if (clean(data.website, 10)) return reply(200); // hidden field: only bots fill it in

  const name = line(data.name, 120);
  const email = line(data.email, 200);
  const message = clean(data.message, 5000);
  if (!name || !message || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) return reply(400, 'invalid');

  const key = process.env.RESEND_API_KEY;
  if (!key) return reply(503, 'not_configured');

  const scope = Array.isArray(data.scope) ? data.scope.slice(0, 10).map((s) => line(s, 60)).join(', ') : '';
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Interested in: ${scope || 'Not sure yet'}`,
    `Tools today: ${line(data.tools, 300) || 'Not given'}`,
    `Timeline: ${line(data.timeline, 60) || 'Not sure yet'}`,
    '',
    message,
  ].join('\n');

  try {
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'Red Owl Labs <onboarding@resend.dev>',
        to: [process.env.CONTACT_TO || 'hello@redowl.studio'],
        reply_to: email,
        subject: `AI inquiry from ${name}`,
        text,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (sent.ok) return reply(200);
    console.error('Resend refused the message', sent.status, await sent.text());
  } catch (error) {
    console.error('Resend could not be reached', error);
  }
  return reply(502, 'send_failed');
}
