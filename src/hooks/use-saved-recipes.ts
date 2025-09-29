"use client";

import { useState, useEffect, useCallback } from "react";
import type { Recipe } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

const STORAGE_KEY = "recipe-radar-saved-recipes";

export function useSavedRecipes() {
  const [savedRecipes, setSavedRecipes] = useState<Recipe[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(STORAGE_KEY);
      if (item) {
        setSavedRecipes(JSON.parse(item));
      }
    } catch (error) {
      console.error("Failed to load saved recipes from local storage", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const updateStorage = (recipes: Recipe[]) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
      setSavedRecipes(recipes);
    } catch (error) {
      console.error("Failed to save recipes to local storage", error);
      toast({
        variant: "destructive",
        title: "Storage Error",
        description: "Could not save your recipes.",
      });
    }
  };

  const addRecipe = useCallback((recipe: Recipe) => {
    const newRecipes = [...savedRecipes, recipe];
    updateStorage(newRecipes);
    toast({
      title: "Recipe Saved!",
      description: `"${recipe.title}" has been added to your collection.`,
    });
  }, [savedRecipes, toast]);

  const removeRecipe = useCallback((recipeTitle: string) => {
    const newRecipes = savedRecipes.filter((r) => r.title !== recipeTitle);
    updateStorage(newRecipes);
    toast({
      title: "Recipe Removed",
      description: `"${recipeTitle}" has been removed from your collection.`,
    });
  }, [savedRecipes, toast]);

  const isSaved = useCallback(
    (recipeTitle: string) => {
      if (!isLoaded) return false;
      return savedRecipes.some((r) => r.title === recipeTitle);
    },
    [savedRecipes, isLoaded]
  );

  return { savedRecipes, addRecipe, removeRecipe, isSaved, isLoaded };
}
