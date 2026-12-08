import { isPolicyConsent } from '@/features/legal/types';
import { saveLoginPolicyConsent } from '@/base/api/server/login-policy-consent';
import { logServerError } from '@/base/api/server/log-server-error';
import { CORE_SERVICE_URL } from '@/base/api/server/backend';
import { NextResponse, type NextRequest } from 'next/server';
import axios from 'axios';
import { sessionClientHeaders } from '@/base/api/server/session-client';

interface VerifyOtpRequestBody {
  policies?: unknown;
  email?: string;
  otp?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = ((await request
      .json()
      .catch(() => ({}))) ?? {}) as VerifyOtpRequestBody;
    const { email, otp } = body;
    if (!isPolicyConsent(body.policies)) {
      return NextResponse.json({ status: 400, message: 'Please accept all current policies before signing in.', data: null }, { status: 400 });
    }

    if (typeof email !== 'string' || !email.trim() || typeof otp !== 'string' || !otp.trim()) {
      return NextResponse.json(
        {
          status: 400,
          message: 'Email and OTP are required.',
          data: null,
        },
        { status: 400 },
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    let identityResponse;
    try {
      identityResponse = await axios.post(
        `${CORE_SERVICE_URL}/api/auth/verify-otp`,
        {
          email: normalizedEmail,
          otp: otp.trim(),
        },
        {
          headers: {
            ...sessionClientHeaders(request),
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
        },
      );
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const errorData = error.response.data as {
          message?: string | string[];
        };
        const errorMessage = Array.isArray(errorData?.message)
          ? errorData.message.join(', ')
          : errorData?.message || 'Invalid OTP';

        return NextResponse.json(
          {
            status: error.response.status,
            message: errorMessage,
            data: null,
          },
          { status: error.response.status },
        );
      }
      throw error;
    }

    const identityData = identityResponse.data;
    const accessToken =
      identityData?.data?.accessToken || identityData?.accessToken;

    if (typeof accessToken !== 'string' || !accessToken) {
      return NextResponse.json({ status: 502, message: 'Invalid login response', data: null }, { status: 502 });
    }

    const consent = await saveLoginPolicyConsent(accessToken, body.policies);
    if (consent.error) return consent.error;
    const user = consent.user;

    const response = NextResponse.json(
      {
        status: 200,
        message: 'OTP verification successful',
        data: {
          user,
        },
      },
      { status: 200, headers: { 'Cache-Control': 'no-store' } },
    );

    if (accessToken) {
      response.cookies.set('access_token', accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 15 * 60, // 15 mins
      });
    }

    const setCookieHeader = identityResponse.headers['set-cookie'];
    const rawSetCookies = Array.isArray(setCookieHeader)
      ? setCookieHeader
      : typeof setCookieHeader === 'string'
        ? [setCookieHeader]
        : [];

    for (const cookieStr of rawSetCookies) {
      if (cookieStr.startsWith('refresh_token=')) {
        const tokenValue = cookieStr
          .split(';')[0]
          .replace('refresh_token=', '');
        if (tokenValue) {
          response.cookies.set('refresh_token', tokenValue, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 30 * 24 * 60 * 60,
          });
        }
      }
    }

    return response;
  } catch (error) {
    logServerError('Error during BFF verify-otp:', error);
    return NextResponse.json(
      {
        status: 500,
        message:
          'Unable to connect to authentication service. Please try again later.',
        data: null,
      },
      { status: 500 },
    );
  }
}
