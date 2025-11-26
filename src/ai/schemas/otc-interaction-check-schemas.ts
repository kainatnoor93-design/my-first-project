import {z} from 'zod';

export const OverTheCounterInteractionCheckInputSchema = z.object({
  medications: z
    .array(z.string())
    .describe('A list of medications, including over-the-counter drugs.'),
});
export type OverTheCounterInteractionCheckInput = z.infer<
  typeof OverTheCounterInteractionCheckInputSchema
>;

export const OverTheCounterInteractionCheckOutputSchema = z.object({
  interactionReport: z
    .string()
    .describe(
      'A report detailing any potential negative interactions between the provided medications.'
    ),
});
export type OverTheCounterInteractionCheckOutput = z.infer<
  typeof OverTheCounterInteractionCheckOutputSchema
>;
