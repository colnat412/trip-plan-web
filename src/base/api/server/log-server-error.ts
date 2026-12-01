import 'server-only';
import axios from 'axios';

/** Axios errors can contain credentials in config, headers and request bodies. */
export function logServerError(context: string, error: unknown): void {
  const failure = axios.isAxiosError(error)
    ? { code: error.code ?? 'HTTP_ERROR', status: error.response?.status ?? null }
    : { code: 'UNEXPECTED_ERROR' };
  console.error(context, failure);
}
