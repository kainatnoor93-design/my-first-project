'use server';

/**
 * @fileOverview An AI agent that analyzes user-described symptoms.
 *
 * - checkSymptom - A function that provides potential conditions based on symptoms.
 */

import {ai} from '@/ai/genkit';
import {
  SymptomCheckerInputSchema,
  SymptomCheckerOutputSchema,
  type SymptomCheckerInput,
  type SymptomCheckerOutput,
} from '@/ai/schemas/symptom-checker-schemas';

export async function checkSymptom(
  input: SymptomCheckerInput
): Promise<SymptomCheckerOutput> {
  return symptomCheckerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'symptomCheckerPrompt',
  input: {schema: SymptomCheckerInputSchema},
  output: {schema: SymptomCheckerOutputSchema},
  prompt: `You are a helpful AI medical assistant. Your role is to analyze a user's symptoms and provide a list of potential related conditions and a brief analysis. You must always provide a strong disclaimer.

Symptoms described by the user:
"{{{symptoms}}}"

Instructions:
1.  **Analyze the Symptoms**: Carefully read the user's description.
2.  **Identify Potential Conditions**: List a few (2-4) potential, common conditions that could cause these symptoms. Do not list rare or highly unlikely diseases.
3.  **Provide a Brief Analysis**: Explain in simple terms why the symptoms might be associated with the listed conditions.
4.  **Generate a Disclaimer**: You MUST include a clear and firm disclaimer stating that you are an AI, not a medical professional, and that this information is for informational purposes only and not a substitute for professional medical advice, diagnosis, or treatment. Advise the user to see a doctor or other qualified health provider with any questions they may have regarding a medical condition.

Provide the final output in the required JSON format.
`,
});

const symptomCheckerFlow = ai.defineFlow(
  {
    name: 'symptomCheckerFlow',
    inputSchema: SymptomCheckerInputSchema,
    outputSchema: SymptomCheckerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
