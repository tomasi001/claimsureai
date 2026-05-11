import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { name, practice, email, phone, message } = await req.json();

  if (!name || !practice || !email) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  // Forward submissions via Resend when RESEND_API_KEY is configured
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const body = `
Name: ${name}
Practice: ${practice}
Email: ${email}
Phone: ${phone || 'Not provided'}

${message || ''}
    `.trim();

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'ClaimSureAI Website <onboarding@resend.dev>',
        to: ['claimsureai@gmail.com'],
        subject: `Free review request from ${name} — ${practice}`,
        text: body,
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }
  }

  return NextResponse.json({ ok: true });
}
