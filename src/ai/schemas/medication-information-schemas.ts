import {z} from 'zod';

export const MedicationInformationInputSchema = z.object({
  medicationName: z.string().describe('The name of the medication to look up.'),
});
export type MedicationInformationInput = z.infer<typeof MedicationInformationInputSchema>;

export const MedicationInformationOutputSchema = z.object({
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
