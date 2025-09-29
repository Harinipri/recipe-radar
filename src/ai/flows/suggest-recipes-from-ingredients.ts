'use server';
/**
 * @fileOverview An AI agent that suggests recipes based on available ingredients.
 *
 * - suggestRecipesFromIngredients - A function that suggests recipes based on ingredients.
 * - SuggestRecipesFromIngredientsInput - The input type for the suggestRecipesFromIngredients function.
 * - SuggestRecipesFromIngredientsOutput - The return type for the suggestRecipesFromIngredients function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRecipesFromIngredientsInputSchema = z.object({
  ingredients: z
    .string()
    .describe('A comma-separated list of ingredients the user has on hand.'),
  dietaryRestrictions: z
    .string()
    .optional()
    .describe('Dietary restrictions such as vegetarian, vegan, gluten-free, etc.'),
  cuisine: z.string().optional().describe('The type of cuisine preferred (e.g., Italian, Mexican, etc.)'),
});
export type SuggestRecipesFromIngredientsInput = z.infer<
  typeof SuggestRecipesFromIngredientsInputSchema
>;

const SuggestRecipesFromIngredientsOutputSchema = z.object({
  recipes: z
    .array(z.string())
    .describe('A list of suggested recipes based on the provided ingredients and preferences.'),
});
export type SuggestRecipesFromIngredientsOutput = z.infer<
  typeof SuggestRecipesFromIngredientsOutputSchema
>;

export async function suggestRecipesFromIngredients(
  input: SuggestRecipesFromIngredientsInput
): Promise<SuggestRecipesFromIngredientsOutput> {
  return suggestRecipesFromIngredientsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRecipesFromIngredientsPrompt',
  input: {schema: SuggestRecipesFromIngredientsInputSchema},
  output: {schema: SuggestRecipesFromIngredientsOutputSchema},
  prompt: `You are a recipe suggestion expert. Given the ingredients a user has on hand, suggest recipes they can make.

Ingredients: {{{ingredients}}}

{{#if dietaryRestrictions}}
Dietary Restrictions: {{{dietaryRestrictions}}}
{{/if}}

{{#if cuisine}}
Cuisine Preference: {{{cuisine}}}
{{/if}}

Suggest 3 recipes that utilize these ingredients, considering any dietary restrictions and cuisine preferences. The recipes should be simple and easy to follow.

Recipes:`,
});

const suggestRecipesFromIngredientsFlow = ai.defineFlow(
  {
    name: 'suggestRecipesFromIngredientsFlow',
    inputSchema: SuggestRecipesFromIngredientsInputSchema,
    outputSchema: SuggestRecipesFromIngredientsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
