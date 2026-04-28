
import { NextResponse } from 'next/server';
import { saveTransaction } from '@/lib/db-simulation';

export async function POST(req: Request) {
  const body = await req.json();
  const { amount, v1, v2, v3 } = body;

  // Simulate prediction logic
  let probability = 0.05;
  if (amount > 10000) probability += 0.4;
  if (v1 < -5) probability += 0.3;
  if (v3 < -3) probability += 0.2;

  probability = Math.min(0.99, probability + Math.random() * 0.1);
  const isFraud = probability > 0.5;
  const prediction = isFraud ? 'Fraud' : 'Not Fraud';

  const record = await saveTransaction({
    amount,
    v1,
    v2,
    v3,
    prediction,
    probability,
  });

  return NextResponse.json({
    ...record,
    prediction,
    probability,
    timestamp: record.timestamp,
  });
}
