export type Recipe = {
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  raw: string; // The original string from the AI
};
