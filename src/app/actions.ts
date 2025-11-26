'use server';

import { getMedicationInformation } from "@/ai/flows/medication-information";
import { checkOverTheCounterInteractions } from "@/ai/flows/otc-interaction-check";
import { generateDietPlan } from "@/ai/flows/diet-plan-flow";
import { checkSymptom } from "@/ai/flows/symptom-checker-flow";
import { findRecipe } from "@/ai/flows/recipe-finder-flow";

import type { MedicationInformationInput } from "@/ai/schemas/medication-information-schemas";
import type { OverTheCounterInteractionCheckInput } from "@/ai/schemas/otc-interaction-check-schemas";
import type { DietPlanInput } from "@/ai/schemas/diet-plan-schemas";
import type { SymptomCheckerInput } from "@/ai/schemas/symptom-checker-schemas";
import type { RecipeFinderInput } from "@/ai/schemas/recipe-finder-schemas";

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

export async function checkSymptomAction(input: SymptomCheckerInput) {
    try {
        const result = await checkSymptom(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to check symptoms.' };
    }
}

export async function findRecipeAction(input: RecipeFinderInput) {
    try {
        const result = await findRecipe(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to find a recipe.' };
    }
}
