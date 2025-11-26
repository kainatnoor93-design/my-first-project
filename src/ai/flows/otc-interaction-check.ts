'use server';

/**
 * @fileOverview A flow that checks for potential negative interactions between multiple medications, including over-the-counter drugs.
 *
 * - checkOverTheCounterInteractions - A function that handles the check for potential negative interactions between medications.
 * - OverTheCounterInteractionCheckInput - The input type for the checkOverTheCounterInteractions function.
 * - OverTheCounterInteractionCheckOutput - The return type for the checkOverTheCounterInteractions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OverTheCounterInteractionCheckInputSchema = z.object({
  medications: z
    .array(z.string())
    .describe('A list of medications, including over-the-counter drugs.'),
});
export type OverTheCounterInteractionCheckInput = z.infer<
  typeof OverTheCounterInteractionCheckInputSchema
>;

const OverTheCounterInteractionCheckOutputSchema = z.object({
  interactionReport: z
    .string()
    .describe(
      'A report detailing any potential negative interactions between the provided medications.'
    ),
});
export type OverTheCounterInteractionCheckOutput = z.infer<
  typeof OverTheCounterInteractionCheckOutputSchema
>;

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
