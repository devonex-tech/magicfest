export const ORGANIZER_EMAILS = ['festmagic@yahoo.com', 'contact@magicartfest.eu'];

export async function notifyOrganizer(subject, text) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;
  const from = process.env.NOTIFY_FROM || 'onboarding@resend.dev';
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ from, to: ORGANIZER_EMAILS, subject, text }),
    });
    if (!res.ok) {
      console.error('Resend notification failed:', res.status, await res.text().catch(() => ''));
      return false;
    }
    return true;
  } catch (err) {
    console.error('Resend notification error:', err);
    return false;
  }
}

export default function handler(req, res) {
  return res.status(404).json({ error: 'Not found' });
}
