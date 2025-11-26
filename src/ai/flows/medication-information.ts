'use server';

/**
 * @fileOverview An AI agent that fetches medication information.
 *
 * - getMedicationInformation - A function that retrieves medication details.
 * - MedicationInformationInput - The input type for the getMedicationInformation function.
 * - MedicationInformationOutput - The return type for the getMedicationInformation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MedicationInformationInputSchema = z.object({
  medicationName: z.string().describe('The name of the medication to look up.'),
});
export type MedicationInformationInput = z.infer<typeof MedicationInformationInputSchema>;

const MedicationInformationOutputSchema = z.object({
  drugImage: z
    .string()
    .describe(
      'A photo of the medication, as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
  dosageInstructions: z.string().describe('Dosage instructions for the medication.'),
  sideEffects: z.string().describe('Possible side effects of the medication.'),
  contraindications: z.string().describe('Contraindications for the medication.'),
});
export type MedicationInformationOutput = z.infer<typeof MedicationInformationOutputSchema>;

export async function getMedicationInformation(
  input: MedicationInformationInput
): Promise<MedicationInformationOutput> {
  return medicationInformationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'medicationInformationPrompt',
  input: {schema: MedicationInformationInputSchema},
  output: {schema: MedicationInformationOutputSchema},
  prompt: `You are a helpful AI assistant that provides information about medications.

  Given the name of a medication, you will respond with information including:

  - A URL of an image of the drug
  - Dosage instructions
  - Possible side effects
  - Contraindications

  Medication Name: {{{medicationName}}}

  Please provide the output in JSON format.

  Considerations:

  - If the medication name is ambiguous, try to find the most common usage.
  - If you can't find any information, return empty strings for all fields.
  `,
});

const medicationInformationFlow = ai.defineFlow(
  {
    name: 'medicationInformationFlow',
    inputSchema: MedicationInformationInputSchema,
    outputSchema: MedicationInformationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
