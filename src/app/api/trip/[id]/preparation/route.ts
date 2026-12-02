import type { NextRequest } from 'next/server';
import { forwardPreparation } from '@/base/api/server/preparation-proxy';
interface RouteContext { params: Promise<{ id: string }> }
export async function GET(request: NextRequest, context: RouteContext) {
  return forwardPreparation(request, (await context.params).id);
}
