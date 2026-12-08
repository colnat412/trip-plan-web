import { POLICY_VERSION } from './constants';

export interface PolicyConsent {
  termsAccepted: true;
  contentAccepted: true;
  privacyAccepted: true;
  version: string;
  locale: 'vi' | 'en';
}

export function createPolicyConsent(locale: string): PolicyConsent {
  return {
    termsAccepted: true, contentAccepted: true, privacyAccepted: true,
    version: POLICY_VERSION, locale: locale === 'en' ? 'en' : 'vi',
  };
}

export function isPolicyConsent(value: unknown): value is PolicyConsent {
  if (!value || typeof value !== 'object') return false;
  const consent = value as Partial<PolicyConsent>;
  return consent.termsAccepted === true && consent.contentAccepted === true
    && consent.privacyAccepted === true && consent.version === POLICY_VERSION
    && (consent.locale === 'vi' || consent.locale === 'en');
}
