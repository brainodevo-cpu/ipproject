'use server';
/**
 * @fileOverview An AI agent that cleans and formats raw transaction data for fraud detection.
 *
 * - cleanDataset - A function that processes raw data into a standardized JSON format.
 * - DataCleanerInput - The input type for the cleanDataset function.
 * - DataCleanerOutput - The return type for the cleanDataset function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DataCleanerInputSchema = z.object({
  rawData: z.string().describe('The raw transaction data (CSV or JSON string).'),
  targetSchema: z.string().optional().describe('Description of expected columns (e.g., amount, v1, v2, v3).'),
});
export type DataCleanerInput = z.infer<typeof DataCleanerInputSchema>;

const DataCleanerOutputSchema = z.object({
  cleanedData: z.array(z.object({
    amount: z.number(),
    v1: z.number(),
    v2: z.number(),
    v3: z.number(),
    timestamp: z.string().optional(),
    prediction: z.string().optional(),
    probability: z.number().optional(),
  })).describe('An array of cleaned and validated transaction objects.'),
  summary: z.string().describe('A summary of changes made (e.g., handled 5 null values, scaled amount).'),
});
export type DataCleanerOutput = z.infer<typeof DataCleanerOutputSchema>;

export async function cleanDataset(input: DataCleanerInput): Promise<DataCleanerOutput> {
  return dataCleanerFlow(input);
}

const dataCleanerPrompt = ai.definePrompt({
  name: 'dataCleanerPrompt',
  input: {schema: DataCleanerInputSchema},
  output: {schema: DataCleanerOutputSchema},
  prompt: `You are a data engineering expert specializing in financial data preprocessing. 
Your task is to take raw, messy transaction data and convert it into a clean, structured JSON format suitable for a fraud detection model.

Raw Data:
{{{rawData}}}

Expected Schema Description:
{{{targetSchema}}}

Cleaning Requirements:
1. Extract numeric values for 'amount', 'v1', 'v2', and 'v3'.
2. If columns are named differently, map them to the closest match.
3. Handle missing values (impute with median or zero if necessary).
4. Remove duplicates.
5. If 'prediction' or 'probability' are present, include them; otherwise, omit.
6. Return a maximum of 10-20 sample rows if the input is very large.

Provide the cleaned JSON array and a brief summary of the cleaning steps performed.`,
});

const dataCleanerFlow = ai.defineFlow(
  {
    name: 'dataCleanerFlow',
    inputSchema: DataCleanerInputSchema,
    outputSchema: DataCleanerOutputSchema,
  },
  async input => {
    const {output} = await dataCleanerPrompt(input);
    return output!;
  }
);
