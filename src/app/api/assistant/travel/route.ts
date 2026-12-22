import { NextResponse, type NextRequest } from 'next/server';
import { CORE_SERVICE_URL } from '@/base/api/server/backend';
import { requirePolicyAcceptance } from '@/base/api/server/policy-access';
import { hasSameRequestOrigin } from '@/base/api/server/request-origin';
import { places, topics } from '@/features/assistant/commands';

export async function POST(request: NextRequest) {
  const headers = { 'Cache-Control': 'private, no-store' };
  const fail = (status: number) => NextResponse.json({ status, data: null }, { status, headers });
  if (!hasSameRequestOrigin(request)) return fail(403);
  const token = request.cookies.get('access_token')?.value;
  if (!token) return fail(401);
  const denied = await requirePolicyAcceptance(request);
  if (denied) return denied;
  const input = await request.json().catch(() => null);
  if (!input || Object.keys(input).length !== 3 || typeof input.place !== 'string' ||
      !Object.hasOwn(places, input.place) || !topics.includes(input.topic) ||
      !['vi', 'en'].includes(input.locale)) return fail(400);
  const { place, topic, locale } = input;
  try {
    const response = await fetch(CORE_SERVICE_URL + '/api/assistant/travel', {
      method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ place, topic, locale }), cache: 'no-store',
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(30000)]),
    });
    if (!response.ok) return fail(response.status);
    const { answer } = await response.json();
    if (typeof answer !== 'string' || !answer.trim()) return fail(502);
    return NextResponse.json({ answer }, { headers });
  } catch { return fail(503); }
}
