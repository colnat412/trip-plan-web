import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export const GET = () => NextResponse.json(
  { version: process.env.NEXT_PUBLIC_APP_VERSION ?? null },
  { headers: { 'Cache-Control': 'no-store, max-age=0', 'CDN-Cache-Control': 'no-store', 'Vercel-CDN-Cache-Control': 'no-store' } },
);
