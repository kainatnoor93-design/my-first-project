'use server';

/**
 * @fileOverview An AI agent that creates a recipe from a list of ingredients.
 *
 * - findRecipe - A function that generates a recipe.
 */

import {ai} from '@/ai/genkit';
import {
  RecipeFinderInputSchema,
  RecipeFinderOutputSchema,
  type RecipeFinderInput,
  type RecipeFinderOutput,
} from '@/ai/schemas/recipe-finder-schemas';

export async function findRecipe(
  input: RecipeFinderInput
): Promise<RecipeFinderOutput> {
  return recipeFinderFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recipeFinderPrompt',
  input: {schema: RecipeFinderInputSchema},
  output: {schema: RecipeFinderOutputSchema},
  prompt: `You are a creative chef who specializes in making delicious, healthy meals from whatever ingredients are available.

A user has the following ingredients and wants to make a {{mealType}}:
{{#each ingredients}}
- {{{this}}}
{{/each}}

Your task is to create a single, complete recipe that uses as many of these ingredients as possible. The recipe should be healthy and easy to follow.

Instructions:
1.  **Analyze the Ingredients**: Look at the ingredients provided and come up with a suitable dish for the specified meal type.
2.  **Create a Recipe Title**: Give the dish a creative and appealing name.
3.  **Write a Description**: Briefly describe the final dish.
4.  **Estimate Times and Servings**: Provide realistic estimates for prep time, cook time, and the number of servings.
5.  **List Ingredients**: Create a clear list of all necessary ingredients, including the ones provided by the user and any additional common pantry staples that might be needed (like oil, salt, pepper, etc.). Specify quantities.
6.  **Write Instructions**: Provide clear, step-by-step instructions for preparing and cooking the dish.
7.  **Add Notes (Optional)**: If relevant, add some helpful notes, such as suggestions for variations, substitutions, or how to store leftovers.

Provide the final output in the required JSON format.
`,
});

const recipeFinderFlow = ai.defineFlow(
  {
    name: 'recipeFinderFlow',
    inputSchema: RecipeFinderInputSchema,
    outputSchema: RecipeFinderOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
