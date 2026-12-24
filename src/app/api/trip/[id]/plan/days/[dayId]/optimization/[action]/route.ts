import { logServerError } from '@/base/api/server/log-server-error';
import { CORE_SERVICE_URL } from '@/base/api/server/backend';
import { NextResponse, type NextRequest } from 'next/server';
import axios from 'axios';

interface RouteContext {
  params: Promise<{ id: string; dayId: string; action: string }>;
}

export async function POST(request: NextRequest, context: RouteContext) {
  try {
    const accessToken = request.cookies.get('access_token')?.value;

    if (!accessToken) {
      return NextResponse.json(
        {
          status: 401,
          message: 'Unauthorized. Please login first.',
          data: null,
        },
        { status: 401 },
      );
    }

    const { id, dayId, action } = await context.params;
    if (!['preview', 'apply'].includes(action) || ![id, dayId].every(value => /^[a-zA-Z0-9_-]+$/.test(value))) {
      return NextResponse.json({ status: 400 }, { status: 400 });
    }
    const body = await request.json().catch(() => ({}));

    const response = await axios.post(
      `${CORE_SERVICE_URL}/api/trip/${id}/plan/days/${dayId}/optimization/${action}`,
      body,
      {
        timeout: 85000,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
          Accept: 'application/json',
        },
      },
    );

    return NextResponse.json(response.data, { status: response.status });
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return NextResponse.json(
        error.response.data || {
          status: error.response.status,
          message: 'Schedule request failed',
          data: null,
        },
        { status: error.response.status },
      );
    }

    logServerError(
      'Error in BFF POST schedule optimization:',
      error,
    );
    return NextResponse.json(
      {
        status: 500,
        message: 'Cannot connect to core service. Please try again later.',
        data: null,
      },
      { status: 500 },
    );
  }
}

