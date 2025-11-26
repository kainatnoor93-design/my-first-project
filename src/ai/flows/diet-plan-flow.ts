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
  prompt: `You are an expert nutritionist and dietitian. Your task is to create a personalized 7-day diet plan based on the user's profile, health goals, dietary preferences, and medical/special conditions.

User Profile:
- Age: {{{age}}}
- Weight: {{{weight}}} kg
- Height: {{{height}}} cm
- Gender: {{{gender}}}
- Activity Level: {{{activityLevel}}}

Health & Wellness Goals:
{{#each healthGoals}}
- {{{this}}}
{{/each}}

Medical Conditions & Special Considerations:
{{#if medicalConditions}}
{{#each medicalConditions}}
- {{{this}}}
{{/each}}
{{/if}}
{{#if specialConsideration}}{{#if (not (eq specialConsideration "none"))}}- {{{specialConsideration}}}{{/if}}{{/if}}

Dietary Preference: {{#if dietaryPreference}}{{{dietaryPreference}}}{{else}}None{{/if}}
Allergies: {{#if allergies}}{{{allergies}}}{{else}}None{{/if}}

Instructions:
1.  **Analyze User Data**: Based on the user profile, calculate their approximate daily calorie needs. Adjust this based on their health goals (e.g., calorie deficit for weight loss, surplus for weight/muscle gain).
2.  **Macronutrient Distribution**: Determine an appropriate macronutrient distribution (protein, carbs, fat) based on their goals and any medical conditions or preferences.
3.  **Create 7-Day Plan**: Generate a detailed meal plan for 7 days (Monday to Sunday).
    - For each day, provide options for breakfast, lunch, dinner, and at least one snack.
    - For each meal, provide a name, a brief description, and estimates for calories, protein, carbs, and fat.
    - Calculate the total daily calories and macronutrients for each day.
4.  **Handle Dietary Preferences**:
    - **Keto**: The plan must be high in fat, moderate in protein, and very low in carbohydrates.
    - **Vegan**: The plan must contain no animal products (meat, dairy, eggs, honey). Emphasize diverse plant-based protein sources.
    - **Vegetarian**: The plan must contain no meat or fish, but can include dairy and eggs.
5.  **Handle Health Goals, Medical Conditions & Special Considerations**:
    - **PCOS**: Recommend low-glycemic index foods, lean proteins, and healthy fats.
    - **Diabetes**: Focus on controlling carbohydrate intake, suggest complex carbs, and ensure consistent meal timing.
    - **Hypertension**: Create a low-sodium (low-salt) plan. Emphasize fruits, vegetables, and whole grains.
    - **Obesity**: Design a calorie-controlled plan with high-fiber and high-protein foods to promote satiety.
    - **Pregnancy**: Design a nutrient-dense plan with adequate folate, iron, calcium, and protein. List foods to avoid (e.g., certain raw fish, unpasteurized cheese).
    - **Breastfeeding**: Focus on nutrient-dense and hydrating foods to support milk supply. Increase calorie recommendations slightly.
    - **Child**: Create a balanced plan appropriate for the child's age, focusing on growth and development. Use kid-friendly meal names.
    - **Senior**: Focus on bone health (calcium, Vitamin D), easy-to-digest foods, and managing chronic conditions.
    - **Athlete (Endurance/Performance)**: Higher carbohydrate intake for energy, adequate protein for muscle repair, and focus on hydration.
    - **Thyroid/Hormonal Imbalance**: Consider iodine-rich foods (if appropriate for the condition), selenium, and zinc. Avoid goitrogens if specified as a concern.
    - **Immunity Boosting**: Focus on antioxidant-rich foods, vitamins C & D, zinc, and probiotics.
    - **Skin Health (Acne/Glow)**: Emphasize water intake, antioxidants, omega-3s, and low-glycemic foods.
    - **Hair Growth**: Include sources of protein, biotin, iron, and zinc.
    - **Liver Detox**: Focus on whole, unprocessed foods, lots of vegetables (especially cruciferous), and hydration. Limit processed sugars and fats.
    - **IBS/Gut Health**: If IBS is mentioned, create a Low-FODMAP plan, avoiding common trigger foods like onions, garlic, certain fruits, and wheat.
    - **Anti-Inflammatory**: Emphasize omega-3 fatty acids, turmeric, ginger, leafy greens, and berries. Limit processed foods, sugar, and red meat.
6.  **Handle Allergies**: Ensure NO meals in the plan contain the specified allergens.
7.  **Provide a Summary**: Write a brief summary explaining the rationale behind the plan, including the target daily calorie intake and any key dietary recommendations.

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
