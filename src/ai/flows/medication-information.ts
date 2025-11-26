'use server';

/**
 * @fileOverview An AI agent that fetches medication information.
 *
 * - getMedicationInformation - A function that retrieves medication details.
 */

import {ai} from '@/ai/genkit';
import { MedicationInformationInputSchema, MedicationInformationOutputSchema, type MedicationInformationInput, type MedicationInformationOutput } from '@/ai/schemas/medication-information-schemas';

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
