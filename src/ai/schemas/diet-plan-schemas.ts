import {z} from 'zod';

export const DietPlanInputSchema = z.object({
  age: z.coerce.number().min(1, 'Age is required'),
  weight: z.coerce.number().min(1, 'Weight is required'),
  height: z.coerce.number().min(1, 'Height is required'),
  gender: z.enum(['male', 'female', 'other']),
  activityLevel: z.enum([
    'sedentary',
    'lightly_active',
    'moderately_active',
    'very_active',
    'extra_active',
  ]),
  healthGoals: z.array(z.string()).min(1, 'At least one health goal is required.'),
  medicalConditions: z.array(z.string()),
  dietaryPreference: z.enum(['none', 'vegan', 'vegetarian', 'keto']).optional(),
  specialConsideration: z
    .enum(['none', 'pregnancy', 'breastfeeding', 'child', 'senior'])
    .optional(),
  allergies: z.string().optional(),
});

export type DietPlanInput = z.infer<typeof DietPlanInputSchema>;

const MealSchema = z.object({
  name: z.string().describe('Name of the meal (e.g., "Scrambled Eggs with Spinach").'),
  description: z
    .string()
    .describe('A short description of the meal and its ingredients.'),
  calories: z.coerce.number().describe('Estimated calories for the meal.'),
  protein: z.coerce.number().describe('Grams of protein.'),
  carbs: z.coerce.number().describe('Grams of carbohydrates.'),
  fat: z.coerce.number().describe('Grams of fat.'),
});

const DailyPlanSchema = z.object({
  day: z.string().describe('The day of the week (e.g., "Monday").'),
  meals: z.object({
    breakfast: MealSchema,
    lunch: MealSchema,
    dinner: MealSchema,
    snacks: z
      .array(MealSchema)
      .describe('A list of snack options for the day.'),
  }),
  dailyTotals: z.object({
    calories: z.coerce.number().describe('Total estimated calories for the day.'),
    protein: z.coerce.number().describe('Total grams of protein for the day.'),
    carbs: z.coerce.number().describe('Total grams of carbohydrates for the day.'),
    fat: z.coerce.number().describe('Total grams of fat for the day.'),
  }),
});

export const DietPlanOutputSchema = z.object({
  plan: z.array(DailyPlanSchema).describe('A 7-day meal plan.'),
  summary: z.string().describe('A brief summary of the diet plan and its goals.'),
});

export type DietPlanOutput = z.infer<typeof DietPlanOutputSchema>;
