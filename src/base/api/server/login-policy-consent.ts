import 'server-only';
import axios from 'axios';
import { NextResponse } from 'next/server';
import { CORE_SERVICE_URL } from './backend';
import type { PolicyConsent } from '@/features/legal/types';
import type { UserProfile } from '@/features/auth/types';

/** Persist the explicit pre-login consent before exposing session cookies. */
export async function saveLoginPolicyConsent(accessToken: string, consent: PolicyConsent) {
  try {
    const response = await axios.post(`${CORE_SERVICE_URL}/api/users/me/policies/accept`, consent, {
      headers: { Authorization: `Bearer ${accessToken}`, Accept: 'application/json' },
      timeout: 15_000,
    });
    const user = response.data?.data as UserProfile | undefined;
    if (!user?.policiesAcceptedAt || !user.policiesVersion) throw new Error('Invalid policy acceptance response');
    return { user };
  } catch (error) {
    const status = axios.isAxiosError(error) && error.response?.status === 400 ? 409 : 502;
    return { error: NextResponse.json({ status, message: 'Unable to save policy consent. Please try again.', data: null }, { status }) };
  }
}
