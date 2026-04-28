import { NextResponse } from 'next/server';
import { importTransactions, clearHistory } from '@/lib/db-simulation';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { records, clearFirst } = body;

    if (clearFirst) {
      await clearHistory();
    }

    const imported = await importTransactions(records);
    return NextResponse.json({ success: true, count: imported.length });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to import data' }, { status: 500 });
  }
}
