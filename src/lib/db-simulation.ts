export interface TransactionRecord {
  id: string;
  amount: number;
  v1: number;
  v2: number;
  v3: number;
  prediction: 'Fraud' | 'Not Fraud';
  probability: number;
  timestamp: string;
}

// Simple in-memory storage for demonstration purposes
let transactionHistory: TransactionRecord[] = [
  {
    id: 'tr_1',
    amount: 149.62,
    v1: -1.3598,
    v2: -0.0727,
    v3: 2.5363,
    prediction: 'Not Fraud',
    probability: 0.02,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: 'tr_2',
    amount: 0.00,
    v1: -1.2341,
    v2: 1.456,
    v3: -1.23,
    prediction: 'Fraud',
    probability: 0.94,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1).toISOString(),
  }
];

export async function saveTransaction(record: Omit<TransactionRecord, 'id' | 'timestamp'>) {
  const newRecord: TransactionRecord = {
    ...record,
    id: `tr_${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date().toISOString(),
  };
  transactionHistory = [newRecord, ...transactionHistory];
  return newRecord;
}

export async function importTransactions(records: Array<Omit<TransactionRecord, 'id' | 'timestamp' | 'prediction' | 'probability'>>) {
  const newRecords: TransactionRecord[] = records.map(r => ({
    ...r,
    id: `tr_${Math.random().toString(36).substr(2, 9)}`,
    prediction: r.amount > 5000 ? 'Fraud' : 'Not Fraud',
    probability: r.amount > 5000 ? 0.85 : 0.05,
    timestamp: new Date().toISOString(),
  }));
  transactionHistory = [...newRecords, ...transactionHistory];
  return newRecords;
}

export async function clearHistory() {
  transactionHistory = [];
  return true;
}

export async function getTransactionHistory() {
  return [...transactionHistory];
}

export async function getCalculatedStats() {
  // Baseline stats (simulating the "trained" model baseline)
  const baseTN = 85284;
  const baseFP = 23;
  const baseFN = 34;
  const baseTP = 102;

  // Add live session data
  let liveTP = 0;
  let liveFP = 0;
  let liveTN = 0;
  let liveFN = 0;

  transactionHistory.forEach(record => {
    // In a real app, we'd know the ground truth. 
    // Here we simulate that high probability transactions are likely actually fraud.
    const isActuallyFraud = record.amount > 5000 || record.v1 < -5; 
    const predictedFraud = record.prediction === 'Fraud';

    if (predictedFraud && isActuallyFraud) liveTP++;
    else if (predictedFraud && !isActuallyFraud) liveFP++;
    else if (!predictedFraud && !isActuallyFraud) liveTN++;
    else if (!predictedFraud && isActuallyFraud) liveFN++;
  });

  const totalTN = baseTN + liveTN;
  const totalFP = baseFP + liveFP;
  const totalFN = baseFN + liveFN;
  const totalTP = baseTP + liveTP;

  const precision = totalTP / (totalTP + totalFP) || 0;
  const recall = totalTP / (totalTP + totalFN) || 0;
  const f1 = (2 * precision * recall) / (precision + recall) || 0;

  return {
    precision,
    recall,
    f1,
    confusionMatrix: [
      { name: 'TN', value: totalTN, color: '#1F4A73' },
      { name: 'FP', value: totalFP, color: '#f87171' },
      { name: 'FN', value: totalFN, color: '#f87171' },
      { name: 'TP', value: totalTP, color: '#17BFBF' },
    ]
  };
}
