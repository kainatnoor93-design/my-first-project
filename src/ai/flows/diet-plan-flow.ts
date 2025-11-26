'use server';

/**
 * @fileOverview An AI agent that generates a personalized diet plan.
 * - generateDietPlan - A function that creates a 7-day meal plan based on user inputs.
 */

import {ai} from '@/ai/genkit';
import {
  DietPlanInputSchema,
  DietPlanOutputSchema,
  type DietPlanInput,
  type DietPlanOutput,
} from '@/ai/schemas/diet-plan-schemas';

export async function generateDietPlan(
  input: DietPlanInput
): Promise<DietPlanOutput> {
  return dietPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dietPlanPrompt',
  input: {schema: DietPlanInputSchema},
  output: {schema: DietPlanOutputSchema},
  prompt: `You are an expert nutritionist and dietitian. Your task is to create a personalized 7-day diet plan based on the user's profile, health goals, and medical conditions.

User Profile:
- Age: {{{age}}}
- Weight: {{{weight}}} kg
- Height: {{{height}}} cm
- Gender: {{{gender}}}
- Activity Level: {{{activityLevel}}}

Health Goals:
{{#each healthGoals}}
- {{{this}}}
{{/each}}

Medical Conditions:
{{#if medicalConditions}}
{{#each medicalConditions}}
- {{{this}}}
{{/each}}
{{else}}
- None
{{/if}}

Allergies: {{#if allergies}}{{{allergies}}}{{else}}None{{/if}}

Instructions:
1.  **Analyze User Data**: Based on the user profile, calculate their approximate daily calorie needs. Adjust this based on their health goals (e.g., calorie deficit for weight loss, surplus for weight/muscle gain).
2.  **Macronutrient Distribution**: Determine an appropriate macronutrient distribution (protein, carbs, fat) based on their goals and any medical conditions.
3.  **Create 7-Day Plan**: Generate a detailed meal plan for 7 days (Monday to Sunday).
    - For each day, provide options for breakfast, lunch, dinner, and at least one snack.
    - For each meal, provide a name, a brief description, and estimates for calories, protein, carbs, and fat.
    - Calculate the total daily calories and macronutrients for each day.
4.  **Handle Medical Conditions**:
    - **PCOS**: Recommend low-glycemic index foods, lean proteins, and healthy fats.
    - **Diabetes**: Focus on controlling carbohydrate intake, suggest complex carbs, and ensure consistent meal timing.
    - **Hypertension**: Create a low-sodium (low-salt) plan. Emphasize fruits, vegetables, and whole grains.
    - **Obesity**: Design a calorie-controlled plan with high-fiber and high-protein foods to promote satiety.
5.  **Handle Allergies**: Ensure NO meals in the plan contain the specified allergens.
6.  **Provide a Summary**: Write a brief summary explaining the rationale behind the plan, including the target daily calorie intake and any key dietary recommendations.

Provide the final output in the required JSON format.
`,
});

const dietPlanFlow = ai.defineFlow(
  {
    name: 'dietPlanFlow',
    inputSchema: DietPlanInputSchema,
    outputSchema: DietPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
