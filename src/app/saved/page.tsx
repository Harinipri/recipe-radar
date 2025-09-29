"use client";

import Header from "@/components/header";
import RecipeCard from "@/components/recipe-card";
import { useSavedRecipes } from "@/hooks/use-saved-recipes";
import { Skeleton } from "@/components/ui/skeleton";
import { ChefHat } from "lucide-react";

export default function SavedRecipesPage() {
  const { savedRecipes, isLoaded } = useSavedRecipes();

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold font-headline">Your Saved Recipes</h1>
          <p className="text-muted-foreground mt-2 text-lg">
            The delicious ideas you didn't want to forget.
          </p>
        </div>

        {!isLoaded && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex flex-col space-y-3">
                <Skeleton className="h-[200px] w-full rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}

        {isLoaded && savedRecipes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedRecipes.map((recipe, index) => (
              <RecipeCard key={`${recipe.title}-${index}`} recipe={recipe} />
            ))}
          </div>
        )}

        {isLoaded && savedRecipes.length === 0 && (
          <div className="text-center py-16 border-2 border-dashed rounded-lg mt-8">
            <ChefHat className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-xl font-medium font-headline">No Saved Recipes Yet</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Go find some recipes and save your favorites!
            </p>
          </div>
        )}
      </main>
    </>
  );
}
