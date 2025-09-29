import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Recipe } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function parseRecipeString(raw: string): Recipe {
  const lines = raw.split('\n').filter(line => line.trim() !== '');

  let title = "Untitled Recipe";
  let description = "";
  const ingredients: string[] = [];
  const instructions: string[] = [];

  let titleLineIndex = 0;
  const titleMatch = lines[0]?.match(/^\s*\*\*(.*?)\*\*/);
  if (titleMatch) {
    title = titleMatch[1].trim();
    titleLineIndex = 1;
  } else if (lines.length > 0) {
    title = lines[0].replace(/[*#]/g, '').trim();
    titleLineIndex = 1;
  }

  let currentSection: 'description' | 'ingredients' | 'instructions' | null = null;
  
  for (let i = titleLineIndex; i < lines.length; i++) {
    const line = lines[i].trim();

    if (line.match(/^(ingredients|ingrédients)/i)) {
      currentSection = 'ingredients';
      continue;
    }
    if (line.match(/^(instructions|steps|préparation|directions)/i)) {
      currentSection = 'instructions';
      continue;
    }

    // If we encounter a list before a section header, infer the section
    if (!currentSection && (line.startsWith('-') || line.startsWith('*'))) {
        currentSection = 'ingredients';
    } else if (currentSection === 'ingredients' && line.match(/^\d+\./)) {
        currentSection = 'instructions';
    } else if (!currentSection) {
        currentSection = 'description';
    }


    if (currentSection === 'ingredients') {
      if (line.startsWith('-') || line.startsWith('*')) {
        ingredients.push(line.substring(1).trim());
      }
    } else if (currentSection === 'instructions') {
      if (line.match(/^\d+\./)) {
        instructions.push(line.substring(line.indexOf('.') + 1).trim());
      } else if (line.startsWith('-') || line.startsWith('*')) {
        instructions.push(line.substring(1).trim());
      }
    } else if (currentSection === 'description') {
        description += line + ' ';
    }
  }

  // Fallback if parsing fails to find lists
  if (ingredients.length === 0 && instructions.length === 0 && lines.length > 1) {
      description = lines.slice(1).join('\n');
  }

  return { title, description: description.trim(), ingredients, instructions, raw };
}
