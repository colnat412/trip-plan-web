export interface UserProfile {
  id: number | string;
  email: string;
  name: string;
  role?: string;
  avatarUrl?: string | null;
  policiesAcceptedAt?: string | null;
  policiesVersion?: string | null;
  requiredPolicyVersion?: string;
  hasPassword?: boolean;
}

export interface LoginPayload {
  policies: import('@/features/legal/types').PolicyConsent;
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginData {
  user?: UserProfile | null;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface RegisterData {
  success: boolean;
  email: string;
  message: string;
}

export interface VerifyOtpPayload {
  policies: import('@/features/legal/types').PolicyConsent;
  email: string;
  otp: string;
}

export interface ResendOtpPayload {
  email: string;
}

export interface GoogleLoginPayload {
  policies: import('@/features/legal/types').PolicyConsent;
  credential: string;
}
