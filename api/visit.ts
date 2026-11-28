interface VisitPayload {
  path?: string;
  referrer?: string;
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json().catch(() => ({}))) as VisitPayload;
    const country = request.headers.get('x-vercel-ip-country') ?? 'unknown';
    const city = request.headers.get('x-vercel-ip-city') ?? 'unknown';
    const userAgent = request.headers.get('user-agent') ?? 'unknown';

    console.info('[PORTFOLIO_VISIT]', {
      timestamp: new Date().toISOString(),
      path: body.path ?? '/',
      referrer: body.referrer || 'direct',
      country,
      city,
      userAgent,
    });

    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
}
