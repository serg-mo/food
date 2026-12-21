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

export type ActionType =
  string | 'blend' | 'chop' | 'cut' | 'knead' | 'mix' | 'slice' | 'stir';

export type MyRecipeStep = string | { [action: ActionType]: MyRecipeStep[] };

export type MyRecipe = {
  header?: string[];
  steps: MyRecipeStep[];
  footer?: string[];
};
