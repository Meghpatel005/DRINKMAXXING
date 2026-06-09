export type ShelfRow = 'top' | 'bottom';

export type IngredientCategory = 'spirit' | 'liqueur' | 'juice' | 'mixer' | 'additive';

export type BottleShape =
  | 'tall-dark'
  | 'square-light'
  | 'curvy-amber'
  | 'flared-green'
  | 'ribbed-green'
  | 'slender-green'
  | 'pear-green'
  | 'blue-rect'
  | 'gold-rect'
  | 'champagne'
  | 'tall-amber'
  | 'curvy-tall'
  | 'square-amber'
  | 'vodka-clear'
  | 'black-label-clear'
  | 'juice-cone'
  | 'soda-siphon';

export interface Ingredient {
  id: string;
  name: string;
  shortName: string;
  category: IngredientCategory;
  shelf: ShelfRow;
  liquidColor: string;
  pointsPerMl: number;
  abv: number;
  notes: string[];
  shape: BottleShape;
  bottleColor: string;
  accentColor: string;
  labelText: string;
  isHarsh?: boolean;
}

export interface PourEntry {
  ingredientId: string;
  name: string;
  amountMl: number;
  liquidColor: string;
}

export type GamePhase =
  | 'idle'
  | 'pouring'
  | 'shaking'
  | 'ready_to_serve'
  | 'serving_pour'
  | 'tasting_suspense'
  | 'tasting_gulp'
  | 'reaction';

export type DeathReactionType =
  | 'shaker_explosion'
  | 'anvil_16_tons'
  | 'angel_heaven'
  | 'fire_breath'
  | 'vomit'
  | 'lethal_collapse'
  | 'frozen_ice'
  | 'electrocuted'
  | 'head_inflate'
  | 'melted_acid'
  | 'rocket_launch'
  | 'shrunk_tiny'
  | 'turned_stone'
  | 'ufo_abduction'
  | 'ghost_scare'
  | 'swallowed_piranha'
  | 'turned_frog'
  | 'piano_crush'
  | 'disco_fever_collapse'
  | 'eyes_pop_out';

export type ReactionType =
  | DeathReactionType
  | 'perfect_mix'
  | 'air_guitar'
  | 'surprisingly_adequate'
  | 'boring_party';

export interface CocktailEvaluation {
  score: number;
  reaction: ReactionType;
  headline: string;
  cocktailTitle: string;
  isFatal: boolean;
  flavorSummary: string;
}

export interface AIReviewResult {
  commentary: string;
  source: 'openrouter' | 'local';
  modelUsed?: string;
  errorHint?: string;
}

export interface DrinkMemoryEntry {
  id: string;
  timestamp: number;
  pours: PourEntry[];
  iceCubes: number;
  lemonTiming: 'none' | 'in_shaker' | 'garnish';
  shakeProgress: number;
  score: number;
  reaction: ReactionType;
  cocktailTitle: string;
  aiCommentary: string;
}
