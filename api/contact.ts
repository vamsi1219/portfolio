interface ContactPayload {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const DEFAULT_RECIPIENT = 'kodurisaivamsi@gmail.com';

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json()) as ContactPayload;
    const fullName = (body.fullName ?? '').trim();
    const email = (body.email ?? '').trim();
    const subject = (body.subject ?? '').trim();
    const message = (body.message ?? '').trim();

    if (!fullName || !email || !subject || !message) {
      return Response.json(
        { ok: false, error: 'All fields are required.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json(
        { ok: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (fullName.length > 80 || subject.length > 120 || message.length < 10 || message.length > 1000) {
      return Response.json(
        { ok: false, error: 'Input length is outside allowed limits.' },
        { status: 400 }
      );
    }

    const country = request.headers.get('x-vercel-ip-country') ?? 'unknown';
    const city = request.headers.get('x-vercel-ip-city') ?? 'unknown';

    // Always visible in Vercel Dashboard -> Logs
    console.info('[PORTFOLIO_QUERY]', {
      timestamp: new Date().toISOString(),
      fullName,
      email,
      subject,
      message,
      country,
      city,
    });

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT;

    if (resendApiKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio Query] ${subject}`,
          text: `New portfolio inquiry\n\nName: ${fullName}\nEmail: ${email}\nLocation: ${city}, ${country}\n\nMessage:\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error('[PORTFOLIO_EMAIL_ERROR]', errText);
        return Response.json(
          {
            ok: false,
            error: 'Query was logged, but email delivery failed. Please use the email link below.',
          },
          { status: 502 }
        );
      }

      return Response.json({
        ok: true,
        emailSent: true,
        message: 'Your query has been sent directly to Vamsi Koduri.',
      });
    }

    return Response.json({
      ok: true,
      emailSent: false,
      message:
        'Your query has been recorded. Email forwarding will activate once RESEND_API_KEY is configured in Vercel.',
    });
  } catch (error) {
    console.error('[PORTFOLIO_CONTACT_EXCEPTION]', error);
    return Response.json(
      { ok: false, error: 'Unable to process your request right now.' },
      { status: 500 }
    );
  }
}
