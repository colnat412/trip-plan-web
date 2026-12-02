import 'server-only';
import axios from 'axios';
import { NextResponse, type NextRequest } from 'next/server';
import { CORE_SERVICE_URL } from './backend';
import { hasSameRequestOrigin } from './request-origin';

export async function forwardPreparation(request: NextRequest, id: string, suggestions = false) {
  const headers = { 'Cache-Control': 'private, no-store' };
  const fail = (status: number, message: string) => NextResponse.json({ status, message, data: null }, { status, headers });
  const token = request.cookies.get('access_token')?.value;
  if (!token) return fail(401, 'Unauthorized');
  if (!/^[A-Za-z0-9]{1,64}$/.test(id)) return fail(400, 'Invalid trip');
  if (suggestions && !hasSameRequestOrigin(request)) return fail(403, 'Invalid origin');
  const language = request.nextUrl.searchParams.get('language') ?? 'vi';
  if (!['vi', 'en'].includes(language)) return fail(400, 'Invalid language');
  try {
    const response = await axios.request({
      method: suggestions ? 'POST' : 'GET',
      url: `${CORE_SERVICE_URL}/api/trip/${id}/preparation${suggestions ? '/suggestions' : ''}`,
      ...(suggestions ? { params: { language }, data: {} } : {}),
      timeout: suggestions ? 45000 : 15000, signal: request.signal,
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    });
    return NextResponse.json(response.data, { status: response.status, headers });
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return fail(error.response.status, error.response.status === 503 ? 'PACKING_SUGGESTIONS_UNAVAILABLE' : 'Preparation request failed');
    }
    return fail(503, 'Preparation service unavailable');
  }
}
