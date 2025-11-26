import { z } from 'zod';

export const DietPlanInputSchema = z.object({
    age: z.number().min(1).describe('Age of the user.'),
    gender: z.enum(['male', 'female', 'other']).describe('Gender of the user.'),
    weight: z.number().min(1).describe('Weight of the user.'),
    height: z.number().min(1).describe('Height of the user.'),
    unit: z.enum(['metric', 'imperial']).describe('Unit system for weight and height.'),
    activityLevel: z.enum(['sedentary', 'lightly_active', 'moderately_active', 'very_active', 'extra_active']).describe('The user\'s daily activity level.'),
    healthGoals: z.array(z.string()).describe('The user\'s health goals (e.g., weight_loss, muscle_gain, maintenance).'),
    allergies: z.array(z.string()).optional().describe('A list of foods the user is allergic to.'),
    medicalConditions: z.array(z.string()).optional().describe('Any relevant medical conditions (e.g., pcos, diabetes, hypertension, obesity).'),
    dietaryPreference: z.enum(['vegetarian', 'vegan', 'pescatarian', 'anything']).describe('The user\'s dietary preference.')
});
export type DietPlanInput = z.infer<typeof DietPlanInputSchema>;

const MealSchema = z.object({
    name: z.string().describe('Name of the meal.'),
    calories: z.number().describe('Estimated calories for the meal.'),
    description: z.string().describe('A short description of the meal and ingredients.'),
});

const DailyPlanSchema = z.object({
    dayOfWeek: z.string().describe('Day of the week (e.g., Monday).'),
    breakfast: MealSchema,
    lunch: MealSchema,
    dinner: MealSchema,
    snacks: z.array(MealSchema).describe('A list of snack options for the day.'),
    dailyTotals: z.object({
        calories: z.number(),
        protein: z.number().describe('in grams'),
        carbs: z.number().describe('in grams'),
        fats: z.number().describe('in grams'),
    }),
});

export const DietPlanOutputSchema = z.object({
    dailyCalorieGoal: z.number().describe('The calculated daily calorie goal for the user.'),
    macronutrientDistribution: z.object({
        protein: z.number().describe('in grams'),
        carbs: z.number().describe('in grams'),
        fats: z.number().describe('in grams'),
    }).describe('The recommended daily macronutrient distribution.'),
    mealPlan: z.array(DailyPlanSchema).describe('A 7-day meal plan.'),
    notes: z.string().describe('Important notes, disclaimers, and advice regarding the diet plan.'),
});
export type DietPlanOutput = z.infer<typeof DietPlanOutputSchema>;
