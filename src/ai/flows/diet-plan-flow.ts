'use server';

/**
 * @fileOverview A flow that generates a personalized diet plan based on user inputs.
 * 
 * - generateDietPlan - A function that handles the diet plan generation process.
 */

import { ai } from '@/ai/genkit';
import { DietPlanInputSchema, DietPlanOutputSchema, type DietPlanInput, type DietPlanOutput } from '@/ai/schemas/diet-plan-schemas';


export async function generateDietPlan(input: DietPlanInput): Promise<DietPlanOutput> {
    return generateDietPlanFlow(input);
}


const prompt = ai.definePrompt({
    name: 'dietPlanPrompt',
    input: { schema: DietPlanInputSchema },
    output: { schema: DietPlanOutputSchema },
    prompt: `You are an expert nutritionist and dietitian. Your task is to create a personalized 7-day diet plan for a user based on their profile and goals.

    **User Profile:**
    - Age: {{age}}
    - Gender: {{gender}}
    - Weight: {{weight}} {{#if (eq unit "metric")}}kg{{else}}lbs{{/if}}
    - Height: {{height}} {{#if (eq unit "metric")}}cm{{else}}ft{{/if}}
    - Activity Level: {{activityLevel}}
    - Health Goals: {{#each healthGoals}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
    - Dietary Preference: {{dietaryPreference}}
    {{#if allergies}}- Allergies: {{#each allergies}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{/if}}
    {{#if medicalConditions}}- Medical Conditions: {{#each medicalConditions}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{/if}}

    **Instructions:**
    1.  **Calculate BMR and TDEE:** First, calculate the user's Basal Metabolic Rate (BMR) using the Mifflin-St Jeor equation. Then, calculate their Total Daily Energy Expenditure (TDEE) based on their activity level.
        - Mifflin-St Jeor for Men: (10 * weight in kg) + (6.25 * height in cm) - (5 * age) + 5
        - Mifflin-St Jeor for Women: (10 * weight in kg) + (6.25 * height in cm) - (5 * age) - 161
        - Activity Multipliers: sedentary=1.2, lightly_active=1.375, moderately_active=1.55, very_active=1.725, extra_active=1.9
        - If units are imperial, convert them first: 1 lb = 0.453592 kg, 1 inch = 2.54 cm.
    2.  **Set Calorie Goal:** Adjust the TDEE based on the user's health goals.
        - For 'weight_loss', subtract 500-750 calories.
        - For 'muscle_gain', add 300-500 calories.
        - For 'maintenance', keep it close to TDEE.
        - Ensure the final calorie goal is not below 1200 for women or 1500 for men.
    3.  **Determine Macronutrient Distribution:** Based on the calorie goal, distribute macronutrients. A balanced starting point is 40% carbs, 30% protein, 30% fats. Adjust based on goals and medical conditions. For example, increase protein for muscle gain, and adjust carbs for diabetes.
    4.  **Create 7-Day Meal Plan:** Generate a meal plan for a full week (Monday to Sunday).
        - Each day should have breakfast, lunch, dinner, and 1-2 snack options.
        - Meals should be diverse, simple to prepare, and use common ingredients.
        - For each meal, provide an estimated calorie count.
        - For each day, calculate the total calories, protein, carbs, and fats.
    5.  **Incorporate Adjustments:**
        - **Allergies:** Strictly avoid any ingredients the user is allergic to.
        - **Medical Conditions:**
            - **PCOS:** Focus on low-GI carbohydrates, lean proteins, and healthy fats.
            - **Diabetes:** Emphasize controlled carbohydrate portions, high fiber, and lean protein.
            - **Hypertension:** Create low-sodium meal options.
            - **Obesity:** Focus on nutrient-dense, lower-calorie foods.
    6.  **Add Notes:** Include a concluding section with a disclaimer that this is a suggestion and the user should consult a healthcare professional. Provide general tips for success, like staying hydrated and listening to their body.

    Provide the final output in the specified JSON format.
    `
});

const generateDietPlanFlow = ai.defineFlow({
    name: 'generateDietPlanFlow',
    inputSchema: DietPlanInputSchema,
    outputSchema: DietPlanOutputSchema,
}, async (input) => {
    const { output } = await prompt(input);
    return output!;
});
