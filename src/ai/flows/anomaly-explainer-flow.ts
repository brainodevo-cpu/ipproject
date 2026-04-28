'use server';
/**
 * @fileOverview An AI agent that explains why a transaction was flagged as potentially fraudulent.
 *
 * - explainFraudAnomaly - A function that generates an explanation for a flagged transaction.
 * - AnomalyExplainerInput - The input type for the explainFraudAnomaly function.
 * - AnomalyExplainerOutput - The return type for the explainFraudAnomaly function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnomalyExplainerInputSchema = z.object({
  transactionDetailsJson: z
    .string()
    .describe(
      'A JSON string containing the detailed transaction features that were used for fraud detection.'
    ),
  isFraud: z.boolean().describe('Whether the transaction was flagged as fraudulent.'),
  fraudProbability: z.number().describe('The probability score of the transaction being fraudulent (0-100).'),
});
export type AnomalyExplainerInput = z.infer<typeof AnomalyExplainerInputSchema>;

const AnomalyExplainerOutputSchema = z.object({
  explanation: z.string().describe('A natural language explanation for why the transaction was flagged as fraudulent.'),
});
export type AnomalyExplainerOutput = z.infer<typeof AnomalyExplainerOutputSchema>;

export async function explainFraudAnomaly(input: AnomalyExplainerInput): Promise<AnomalyExplainerOutput> {
  return anomalyExplainerFlow(input);
}

const anomalyExplainerPrompt = ai.definePrompt({
  name: 'anomalyExplainerPrompt',
  input: {schema: AnomalyExplainerInputSchema},
  output: {schema: AnomalyExplainerOutputSchema},
  prompt: `You are an expert fraud detection analyst. Your task is to provide a clear, concise, and easy-to-understand explanation for why a given transaction might have been flagged as fraudulent.
Focus on the key features and patterns in the transaction details that contribute to its fraud probability.
If the transaction was not flagged as fraudulent, explain why it appears to be legitimate.

Transaction Details (JSON):
{{{transactionDetailsJson}}}

Fraud Status: {{{isFraud}}}
Fraud Probability: {{{fraudProbability}}}%

Based on the provided information, explain the potential reasons for the fraud flag or its legitimacy. Your explanation should be helpful for a user to understand the risk factors.`,
});

const anomalyExplainerFlow = ai.defineFlow(
  {
    name: 'anomalyExplainerFlow',
    inputSchema: AnomalyExplainerInputSchema,
    outputSchema: AnomalyExplainerOutputSchema,
  },
  async input => {
    const {output} = await anomalyExplainerPrompt(input);
    return output!;
  }
);
