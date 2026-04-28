
import { NextResponse } from 'next/server';
import { getTransactionHistory } from '@/lib/db-simulation';

export async function GET() {
  const history = await getTransactionHistory();
  return NextResponse.json(history);
}
