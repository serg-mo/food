export type BrevilleRecipe = {
  name: string;
  temp: number;
  intensity: string;
  timerStart: string;
  timerEnd: string;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
};


export type MyRecipeStep = string | { [key: string]: MyRecipeStep[]; };

export type MyRecipe = {
  header?: string[];
  steps: MyRecipeStep[];
  footer?: string[];
};