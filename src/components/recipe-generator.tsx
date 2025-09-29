"use client";

import { useFormState, useFormStatus } from "react-dom";
import { generateRecipes, type FormState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles, ChefHat } from "lucide-react";
import RecipeCard from "./recipe-card";
import { Skeleton } from "./ui/skeleton";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const initialState: FormState = {
  message: "",
  recipes: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full text-lg py-6">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Finding Recipes...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-5 w-5" />
          Generate Recipes
        </>
      )}
    </Button>
  );
}

export default function RecipeGenerator() {
  const [state, formAction] = useFormState(generateRecipes, initialState);
  const { pending } = useFormStatus();
  const { toast } = useToast();
  
  const noResultsImage = PlaceHolderImages.find(img => img.id === 'no-results') || { imageUrl: 'https://picsum.photos/seed/empty-pot/400/400', imageHint: 'empty pot' };

  useEffect(() => {
    if (state.message && state.recipes === null && !state.fieldErrors) {
       toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <Card className="sticky top-24 shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <ChefHat className="text-primary"/>
              Find a Recipe
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="ingredients">What ingredients do you have?</Label>
                <Textarea
                  id="ingredients"
                  name="ingredients"
                  placeholder="e.g., chicken, rice, broccoli"
                  rows={4}
                />
                 {state.fieldErrors?.ingredients && (
                    <p className="text-sm font-medium text-destructive">{state.fieldErrors.ingredients[0]}</p>
                 )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="cuisine">Cuisine Preference</Label>
                <Select name="cuisine" defaultValue="any">
                  <SelectTrigger id="cuisine">
                    <SelectValue placeholder="Select a cuisine" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="Italian">Italian</SelectItem>
                    <SelectItem value="Mexican">Mexican</SelectItem>
                    <SelectItem value="Indian">Indian</SelectItem>
                    <SelectItem value="Chinese">Chinese</SelectItem>
                    <SelectItem value="American">American</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Dietary Needs</Label>
                <RadioGroup name="dietary" defaultValue="none" className="flex flex-wrap gap-x-4 gap-y-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="none" id="none" />
                    <Label htmlFor="none">None</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="vegetarian" id="vegetarian" />
                    <Label htmlFor="vegetarian">Vegetarian</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="vegan" id="vegan" />
                    <Label htmlFor="vegan">Vegan</Label>
                  </div>
                   <div className="flex items-center space-x-2">
                    <RadioGroupItem value="gluten-free" id="gluten-free" />
                    <Label htmlFor="gluten-free">Gluten-Free</Label>
                  </div>
                </RadioGroup>
              </div>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-2">
        <div className="space-y-6">
          {state.recipes === null && !pending && (
            <div className="text-center py-20 px-4 border-2 border-dashed rounded-lg flex flex-col items-center justify-center h-full min-h-[500px]">
              <Sparkles className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-2xl font-bold font-headline">Welcome to Recipe Radar</h3>
              <p className="mt-2 text-muted-foreground max-w-md">
                Enter some ingredients and let our AI chef inspire your next meal. Your culinary adventure awaits!
              </p>
            </div>
          )}

          {pending && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(2)].map((_, i) => (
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
          
          {state.recipes && state.recipes.length > 0 && (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in-50 duration-500">
              {state.recipes.map((recipe, index) => (
                <RecipeCard key={index} recipe={recipe} />
              ))}
            </div>
          )}

          {state.recipes?.length === 0 && (
             <div className="text-center py-20 px-4 border-2 border-dashed rounded-lg flex flex-col items-center justify-center h-full min-h-[500px]">
              <Image src={noResultsImage.imageUrl} width={150} height={150} alt="No results" className="rounded-full shadow-lg" data-ai-hint={noResultsImage.imageHint} />
              <h3 className="mt-4 text-2xl font-bold font-headline">No Recipes Found</h3>
              <p className="mt-2 text-muted-foreground max-w-md">
                Our AI chef couldn't find any matches. Try using different ingredients or options.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
