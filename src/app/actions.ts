"use server";

import { suggestRecipesFromPrompt } from "@/ai/flows/suggest-recipes-from-prompt";
import { z } from "zod";

const recipeSchema = z.object({
  ingredients: z.string().min(3, "Please enter at least one ingredient."),
  cuisine: z.string().optional(),
  dietary: z.string().optional(),
});

export type FormState = {
  message: string;
  recipes: string[] | null;
  fieldErrors?: {
    ingredients?: string[];
    cuisine?: string[];
    dietary?: string[];
  }
};

export async function generateRecipes(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {

  const validatedFields = recipeSchema.safeParse({
    ingredients: formData.get("ingredients"),
    cuisine: formData.get("cuisine"),
    dietary: formData.get("dietary"),
  });

  if (!validatedFields.success) {
    return {
      message: "Please check your inputs.",
      recipes: null,
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { ingredients, cuisine, dietary } = validatedFields.data;

  let prompt = `Suggest 3 simple recipes based on these ingredients: ${ingredients}.`;
  if (cuisine && cuisine !== "any") {
    prompt += ` The cuisine should be ${cuisine}.`;
  }
  if (dietary && dietary !== "none") {
    prompt += ` The recipe must be ${dietary}.`;
  }
  prompt += " For each recipe, provide a title in bold markdown on its own line, followed by a short one-sentence description, then a section for 'Ingredients:' with a bulleted list, and a section for 'Instructions:' with a numbered list.";

  try {
    const result = await suggestRecipesFromPrompt({ prompt });
    if (result.recipes && result.recipes.length > 0) {
      return {
        message: "Here are some recipe ideas!",
        recipes: result.recipes,
      };
    } else {
      return {
        message: "The AI couldn't find any recipes. Try being more specific!",
        recipes: [],
      };
    }
  } catch (error) {
    console.error(error);
    return {
      message: "An error occurred while generating recipes. Please try again.",
      recipes: null,
    };
  }
}
