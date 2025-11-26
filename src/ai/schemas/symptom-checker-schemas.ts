import {z} from 'zod';

export const SymptomCheckerInputSchema = z.object({
  symptoms: z
    .string()
    .min(10, 'Please describe your symptoms in at least 10 characters.')
    .describe('A detailed description of the user\'s symptoms.'),
});
export type SymptomCheckerInput = z.infer<typeof SymptomCheckerInputSchema>;

export const SymptomCheckerOutputSchema = z.object({
  isSerious: z
    .boolean()
    .describe(
      'Set to true if symptoms are serious and require immediate medical attention.'
    ),
  possibleCause: z
    .string()
    .describe(
      'A general, non-diagnostic category for the symptoms (e.g., "Digestive Discomfort", "Possible Viral Infection").'
    ),
  analysis: z
    .string()
    .describe(
      'A brief analysis of the symptoms and why they might relate to the possible cause.'
    ),
  overTheCounterMedication: z
    .string()
    .describe(
      'A list of safe, common over-the-counter medication options. Must include a disclaimer to consult a doctor.'
    ),
  naturalRemedies: z
    .string()
    .describe(
      'Dietitian-based natural remedies and lifestyle suggestions (e.g., hydration, herbal teas, foods to eat/avoid).'
    ),
  disclaimer: z
    .string()
    .describe(
      'A standard disclaimer stating that this is not medical advice and the user should consult a healthcare professional.'
    ),
});

export type SymptomCheckerOutput = z.infer<typeof SymptomCheckerOutputSchema>;
