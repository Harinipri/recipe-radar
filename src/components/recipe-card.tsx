"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Bookmark, BookmarkCheck, ChefHat, List } from "lucide-react";
import { useSavedRecipes } from "@/hooks/use-saved-recipes";
import type { Recipe } from "@/lib/types";
import { parseRecipeString } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";

type RecipeCardProps = {
  recipe: Recipe | string;
};

export default function RecipeCard({ recipe: recipeProp }: RecipeCardProps) {
  const recipe = typeof recipeProp === 'string' ? parseRecipeString(recipeProp) : recipeProp;
  const { addRecipe, removeRecipe, isSaved } = useSavedRecipes();

  const saved = isSaved(recipe.title);

  const handleSaveToggle = () => {
    if (saved) {
      removeRecipe(recipe.title);
    } else {
      addRecipe(recipe);
    }
  };
  
  const placeholderImage = PlaceHolderImages.find(img => img.id === 'recipe-card-1') || { imageUrl: 'https://picsum.photos/seed/recipe1/600/400', imageHint: 'food plate' };

  return (
    <Card className="overflow-hidden transition-all hover:shadow-xl w-full flex flex-col">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={placeholderImage.imageUrl}
            alt={recipe.title}
            fill
            className="object-cover"
            data-ai-hint={placeholderImage.imageHint}
          />
        </div>
        <div className="p-6 pb-2">
          <CardTitle className="font-headline text-2xl">{recipe.title}</CardTitle>
          {recipe.description && (
            <CardDescription className="pt-2 italic">{recipe.description}</CardDescription>
          )}
        </div>
      </CardHeader>
      <CardContent className="px-6 pt-0 flex-grow">
        <Accordion type="single" collapsible className="w-full">
          {recipe.ingredients.length > 0 && (
            <AccordionItem value="ingredients">
              <AccordionTrigger>
                <div className="flex items-center gap-2 font-headline">
                  <ChefHat className="h-5 w-5 text-primary" /> Ingredients
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc space-y-1 pl-6">
                  {recipe.ingredients.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          )}
          {recipe.instructions.length > 0 && (
            <AccordionItem value="instructions">
              <AccordionTrigger>
                <div className="flex items-center gap-2 font-headline">
                  <List className="h-5 w-5 text-primary" /> Instructions
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <ol className="list-decimal space-y-2 pl-6">
                  {recipe.instructions.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ol>
              </AccordionContent>
            </AccordionItem>
          )}
        </Accordion>
      </CardContent>
      <CardFooter>
        <Button onClick={handleSaveToggle} className="w-full" variant={saved ? "secondary" : "default"}>
          {saved ? (
            <>
              <BookmarkCheck className="mr-2" /> Saved
            </>
          ) : (
            <>
              <Bookmark className="mr-2" /> Save Recipe
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
