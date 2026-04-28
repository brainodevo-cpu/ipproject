export interface ModelMetric {
  name: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  auc: number;
}

export const modelMetrics: ModelMetric[] = [
  {
    name: 'XGBoost',
    accuracy: 0.9995,
    precision: 0.94,
    recall: 0.82,
    f1: 0.88,
    auc: 0.98,
  },
  {
    name: 'Random Forest',
    accuracy: 0.9994,
    precision: 0.92,
    recall: 0.78,
    f1: 0.84,
    auc: 0.97,
  },
  {
    name: 'Logistic Regression',
    accuracy: 0.9991,
    precision: 0.88,
    recall: 0.61,
    f1: 0.72,
    auc: 0.95,
  },
];

export const confusionMatrixData = [
  { name: 'TN', value: 85284, color: '#1F4A73' },
  { name: 'FP', value: 23, color: '#f87171' },
  { name: 'FN', value: 34, color: '#f87171' },
  { name: 'TP', value: 102, color: '#17BFBF' },
];

export const rocCurveData = [
  { fpr: 0, tpr: 0 },
  { fpr: 0.05, tpr: 0.8 },
  { fpr: 0.1, tpr: 0.9 },
  { fpr: 0.2, tpr: 0.95 },
  { fpr: 0.5, tpr: 0.98 },
  { fpr: 1, tpr: 1 },
];

export const datasetSample = [
  { time: 0, v1: -1.3598, v2: -0.0727, v3: 2.5363, amount: 149.62, class: 0 },
  { time: 0, v1: 1.1918, v2: 0.2661, v3: 0.1664, amount: 2.69, class: 0 },
  { time: 1, v1: -1.3583, v2: -1.3401, v3: 1.7732, amount: 378.66, class: 0 },
  { time: 1, v1: -0.9662, v2: -0.1852, v3: 1.7929, amount: 123.50, class: 0 },
  { time: 2, v1: -1.1582, v2: 0.8777, v3: 1.5487, amount: 69.99, class: 0 },
  { time: 541, v1: -1.2341, v2: 1.456, v3: -1.23, amount: 0.00, class: 1 },
  { time: 623, v1: 1.25, v2: -0.5, v3: 0.1, amount: 75.00, class: 0 },
];