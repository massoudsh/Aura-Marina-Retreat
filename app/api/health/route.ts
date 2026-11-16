import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

/**
 * Container liveness probe. Deliberately dependency-free: it must stay up even
 * when Supabase or Resend are unreachable so orchestrators restart only on real
 * process failure.
 */
export async function GET() {
  return NextResponse.json(
    { status: 'ok', uptime: Math.round(process.uptime()) },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
