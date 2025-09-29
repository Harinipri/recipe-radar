'use server';

/**
 * @fileOverview Recipe suggestion flow that takes a free text prompt and returns recipe suggestions.
 *
 * - suggestRecipesFromPrompt - A function that handles the recipe suggestion process.
 * - SuggestRecipesFromPromptInput - The input type for the suggestRecipesFromPrompt function.
 * - SuggestRecipesFromPromptOutput - The return type for the suggestRecipesFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRecipesFromPromptInputSchema = z.object({
  prompt: z.string().describe('A free text prompt describing the desired recipe.'),
});
export type SuggestRecipesFromPromptInput = z.infer<
  typeof SuggestRecipesFromPromptInputSchema
>;

const SuggestRecipesFromPromptOutputSchema = z.object({
  recipes: z
    .array(z.string())
    .describe('An array of recipe suggestions based on the prompt.'),
});
export type SuggestRecipesFromPromptOutput = z.infer<
  typeof SuggestRecipesFromPromptOutputSchema
>;

export async function suggestRecipesFromPrompt(
  input: SuggestRecipesFromPromptInput
): Promise<SuggestRecipesFromPromptOutput> {
  return suggestRecipesFromPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRecipesFromPromptPrompt',
  input: {schema: SuggestRecipesFromPromptInputSchema},
  output: {schema: SuggestRecipesFromPromptOutputSchema},
  prompt: `You are a recipe suggestion expert. Based on the user's prompt, suggest some recipes.

Prompt: {{{prompt}}}

Recipes:`,
});

const suggestRecipesFromPromptFlow = ai.defineFlow(
  {
    name: 'suggestRecipesFromPromptFlow',
    inputSchema: SuggestRecipesFromPromptInputSchema,
    outputSchema: SuggestRecipesFromPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
