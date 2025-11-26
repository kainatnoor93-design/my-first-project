'use server';

/**
 * @fileOverview A flow that checks for potential negative interactions between multiple medications, including over-the-counter drugs.
 *
 * - checkOverTheCounterInteractions - A function that handles the check for potential negative interactions between medications.
 */

import {ai} from '@/ai/genkit';
import { OverTheCounterInteractionCheckInputSchema, OverTheCounterInteractionCheckOutputSchema, type OverTheCounterInteractionCheckInput, type OverTheCounterInteractionCheckOutput } from '@/ai/schemas/otc-interaction-check-schemas';


export async function checkOverTheCounterInteractions(
  input: OverTheCounterInteractionCheckInput
): Promise<OverTheCounterInteractionCheckOutput> {
  return overTheCounterInteractionCheckFlow(input);
}

const prompt = ai.definePrompt({
  name: 'overTheCounterInteractionCheckPrompt',
  input: {schema: OverTheCounterInteractionCheckInputSchema},
  output: {schema: OverTheCounterInteractionCheckOutputSchema},
  prompt: `You are a pharmacist. Determine if there are any negative interactions between the following list of medications, including over-the-counter drugs.

Medications: {{{medications}}}

Provide a detailed report about any potential negative interactions. If there are no interactions, state that clearly.`,
});

const overTheCounterInteractionCheckFlow = ai.defineFlow(
  {
    name: 'overTheCounterInteractionCheckFlow',
    inputSchema: OverTheCounterInteractionCheckInputSchema,
    outputSchema: OverTheCounterInteractionCheckOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
