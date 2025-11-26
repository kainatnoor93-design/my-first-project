'use server';

import { getMedicationInformation } from "@/ai/flows/medication-information";
import { checkOverTheCounterInteractions } from "@/ai/flows/otc-interaction-check";
import { generateDietPlan } from "@/ai/flows/diet-plan-flow";

import type { MedicationInformationInput } from "@/ai/schemas/medication-information-schemas";
import type { OverTheCounterInteractionCheckInput } from "@/ai/schemas/otc-interaction-check-schemas";
import type { DietPlanInput } from "@/ai/schemas/diet-plan-schemas";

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

export async function generateDietPlanAction(input: DietPlanInput) {
    try {
        const result = await generateDietPlan(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to generate diet plan.' };
    }
}
