import { logServerError } from '@/base/api/server/log-server-error';
import { CORE_SERVICE_URL } from '@/base/api/server/backend';
import { NextResponse, type NextRequest } from 'next/server';
import axios from 'axios';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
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

    const status = request.nextUrl.searchParams.get('status');
    if (status && !['ACTIVE', 'INVITED', 'LEFT', 'REMOVED'].includes(status)) {
      return NextResponse.json({ status: 400, message: 'Invalid member status', data: null }, { status: 400 });
    }
    const { id } = await context.params;

    const response = await axios.get(
      `${CORE_SERVICE_URL}/api/trip/${id}/members`,
      {
        params: status ? { status } : undefined,
        headers: {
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
          message: 'Error fetching members from core service',
          data: null,
        },
        { status: error.response.status },
      );
    }

    logServerError('Error in BFF GET /api/trip/[id]/members:', error);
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

    const { id } = await context.params;
    const body = await request.json();

    const response = await axios.post(
      `${CORE_SERVICE_URL}/api/trip/${id}/members/invite`,
      body,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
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
          message: 'Error inviting member to trip',
          data: null,
        },
        { status: error.response.status },
      );
    }

    logServerError('Error in BFF POST /api/trip/[id]/members/invite:', error);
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
