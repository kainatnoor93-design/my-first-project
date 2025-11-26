import {z} from 'zod';

export const RecipeFinderInputSchema = z.object({
  ingredients: z.array(z.string()).min(1, 'Please enter at least one ingredient.'),
  mealType: z.enum(['main_course', 'snack', 'dessert', 'breakfast', 'smoothie']),
});

export type RecipeFinderInput = z.infer<typeof RecipeFinderInputSchema>;

export const RecipeFinderOutputSchema = z.object({
    title: z.string().describe('A creative and appealing title for the recipe.'),
    description: z.string().describe('A short, enticing description of the dish.'),
    prepTime: z.string().describe('Estimated preparation time (e.g., "15 minutes").'),
    cookTime: z.string().describe('Estimated cooking time (e.g., "25 minutes").'),
    servings: z.string().describe('Number of servings the recipe makes.'),
    ingredients: z.array(z.string()).describe('A list of all ingredients required, with quantities.'),
    instructions: z.array(z.string()).describe('Step-by-step cooking instructions.'),
    notes: z.string().optional().describe('Optional tips, variations, or storage instructions.'),
});

export type RecipeFinderOutput = z.infer<typeof RecipeFinderOutputSchema>;
