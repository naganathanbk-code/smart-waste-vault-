'use server';
/**
 * @fileOverview This file implements a Genkit flow for predicting and scheduling waste collections.
 *
 * - predictiveCollectionScheduling - A function that suggests optimized waste collection routes and schedules.
 * - PredictiveCollectionSchedulingInput - The input type for the predictiveCollectionScheduling function.
 * - PredictiveCollectionSchedulingOutput - The return type for the predictiveCollectionScheduling function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const VaultLocationSchema = z.object({
  lat: z.number().describe('Latitude of the vault.'),
  lng: z.number().describe('Longitude of the vault.'),
});

const WasteVaultSchema = z.object({
  id: z.string().describe('Unique identifier for the waste vault.'),
  location: VaultLocationSchema.describe('Geographical coordinates of the vault.'),
  currentFillLevel: z.number().min(0).max(100).describe('Current fill level of the vault as a percentage (0-100).'),
  wasteType: z.enum(['wet', 'dry']).describe('Type of waste the vault collects (wet or dry).'),
});

const PredictiveCollectionSchedulingInputSchema = z.object({
  currentDate: z.string().describe('The current date in YYYY-MM-DD format.'),
  vaults: z.array(WasteVaultSchema).describe('An array of waste vaults with their current status.'),
  historicalCollectionSummaries: z.string().describe('A summarized text description of historical collection patterns and fill rates for various vaults. E.g., "Vault A usually fills up by 90% every 3 days. Vault B fills slowly. Wet waste vaults fill faster on weekends."'),
  averageDailyWasteGeneration: z.string().describe('A summarized text description of average daily waste generation patterns. E.g., "On average, wet waste vaults generate 5% fill per day, dry waste 2% per day. Weekends see a 10% increase in wet waste generation."'),
});
export type PredictiveCollectionSchedulingInput = z.infer<typeof PredictiveCollectionSchedulingInputSchema>;

const ScheduledCollectionSchema = z.object({
  vaultId: z.string().describe('ID of the vault to be collected.'),
  scheduledDateTime: z.string().describe('The suggested date and time for collection in ISO 8601 format (e.g., 2024-07-20T10:00:00).'),
  estimatedFillLevelAtCollection: z.number().min(0).max(100).describe('Estimated fill level of the vault when it is collected.'),
});

const PredictiveCollectionSchedulingOutputSchema = z.object({
  optimizedRoute: z.array(z.string()).describe('An ordered list of vault IDs representing the most efficient collection route.'),
  scheduledCollections: z.array(ScheduledCollectionSchema).describe('Details of each scheduled collection.'),
  efficiencyImprovements: z.string().describe('A textual explanation of expected efficiency improvements (e.g., "Reduced fuel consumption by 15% due to optimized routing. Decreased overflow incidents by 20%.").'),
  notes: z.string().describe('Any additional notes or reasoning for the suggested schedule and route.'),
});
export type PredictiveCollectionSchedulingOutput = z.infer<typeof PredictiveCollectionSchedulingOutputSchema>;

export async function predictiveCollectionScheduling(
  input: PredictiveCollectionSchedulingInput
): Promise<PredictiveCollectionSchedulingOutput> {
  return predictiveCollectionSchedulingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictiveCollectionSchedulingPrompt',
  input: { schema: PredictiveCollectionSchedulingInputSchema },
  output: { schema: PredictiveCollectionSchedulingOutputSchema },
  prompt: `You are an expert waste management logistics supervisor. Your task is to analyze the current status of waste vaults, historical data, and waste generation patterns to suggest an optimized collection route and schedule.

Current Date: {{{currentDate}}}

Waste Vaults Status:
{{#each vaults}}
- Vault ID: {{{id}}}, Type: {{{wasteType}}}, Fill Level: {{{currentFillLevel}}}%, Location: (Lat: {{{location.lat}}}, Lng: {{{location.lng}}})
{{/each}}

Historical Collection Summaries:
{{{historicalCollectionSummaries}}}

Average Daily Waste Generation Patterns:
{{{averageDailyWasteGeneration}}}

Considering the above information, generate the most efficient collection route and schedule to minimize operational costs, prevent overflows, and maintain hygiene. Provide an explanation of the expected efficiency improvements and any relevant notes. The schedule should consider the current date and project future fill levels for timely collection.
`,
});

const predictiveCollectionSchedulingFlow = ai.defineFlow(
  {
    name: 'predictiveCollectionSchedulingFlow',
    inputSchema: PredictiveCollectionSchedulingInputSchema,
    outputSchema: PredictiveCollectionSchedulingOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
