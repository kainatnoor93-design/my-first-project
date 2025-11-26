'use server';

import { getMedicationInformation, MedicationInformationInput } from "@/ai/flows/medication-information";
import { checkOverTheCounterInteractions, OverTheCounterInteractionCheckInput } from "@/ai/flows/otc-interaction-check";

export async function getMedicationInfoAction(input: MedicationInformationInput) {
    try {
        const result = await getMedicationInformation(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to fetch medication information.' };
    }
}

export async function checkInteractionsAction(input: OverTheCounterInteractionCheckInput) {
     try {
        const result = await checkOverTheCounterInteractions(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to check interactions.' };
    }
}
