import {z} from 'zod';

export const SymptomCheckerInputSchema = z.object({
  symptoms: z
    .string()
    .min(10, 'Please describe your symptoms in at least 10 characters.')
    .describe('A detailed description of the user\'s symptoms.'),
});
export type SymptomCheckerInput = z.infer<typeof SymptomCheckerInputSchema>;

export const SymptomCheckerOutputSchema = z.object({
  potentialConditions: z
    .array(z.string())
    .describe(
      'A list of potential medical conditions that could be related to the symptoms.'
    ),
  analysis: z
    .string()
    .describe(
      'A detailed analysis of the symptoms and why they might relate to the potential conditions.'
    ),
  disclaimer: z
    .string()
    .describe(
      'A standard disclaimer stating that this is not medical advice and the user should consult a healthcare professional.'
    ),
});
export type SymptomCheckerOutput = z.infer<typeof SymptomCheckerOutputSchema>;
