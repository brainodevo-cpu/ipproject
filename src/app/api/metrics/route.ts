import { NextResponse } from 'next/server';
import { getCalculatedStats } from '@/lib/db-simulation';

export async function GET() {
  const stats = await getCalculatedStats();
  return NextResponse.json(stats);
}
