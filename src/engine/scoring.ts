import { MAX_SHAKER_ML } from '../config/aiConfig';
import { INGREDIENT_BY_ID } from '../config/ingredients';
import type { CocktailEvaluation, PourEntry, ReactionType } from '../types/game';

interface DrinkMetrics {
  totalMl: number;
  variety: number;
  averageAbv: number;
  baseScore: number;
  ids: Set<string>;
}

export const ALL_DEATH_REACTIONS: ReactionType[] = [
  'shaker_explosion',
  'anvil_16_tons',
  'angel_heaven',
  'fire_breath',
  'vomit',
  'lethal_collapse',
  'frozen_ice',
  'electrocuted',
  'head_inflate',
  'melted_acid',
  'rocket_launch',
  'shrunk_tiny',
  'turned_stone',
  'ufo_abduction',
  'ghost_scare',
  'swallowed_piranha',
  'turned_frog',
  'piano_crush',
  'disco_fever_collapse',
  'eyes_pop_out',
];

function analyzeMetrics(pours: PourEntry[]): DrinkMetrics {
  let totalMl = 0;
  let weightedAbv = 0;
  let baseScore = 0;

  for (const pour of pours) {
    const ing = INGREDIENT_BY_ID[pour.ingredientId];
    if (!ing) continue;
    totalMl += pour.amountMl;
    weightedAbv += ing.abv * pour.amountMl;
    baseScore += ing.pointsPerMl * pour.amountMl;
  }

  return {
    totalMl,
    variety: pours.length,
    averageAbv: totalMl > 0 ? weightedAbv / totalMl : 0,
    baseScore,
    ids: new Set(pours.map((p) => p.ingredientId)),
  };
}

function getRatioOf(pours: PourEntry[], id: string, totalMl: number): number {
  if (totalMl <= 0) return 0;
  const entry = pours.find((p) => p.ingredientId === id);
  return entry ? entry.amountMl / totalMl : 0;
}

function detectCocktailTitle(pours: PourEntry[], m: DrinkMetrics): string {
  if (m.totalMl < 5) return 'Empty Glass Mirage';
  if (m.variety === 1) return `Straight ${pours[0].name}`;
  const hasOrangeLiqueur = m.ids.has('triple-sec') || m.ids.has('cointreau');
  const hasCosmoMixer = m.ids.has('cranberry-juice') || m.ids.has('lime-juice');
  if (m.ids.has('vodka') && hasOrangeLiqueur && hasCosmoMixer) return 'The Cosmopolitan';
  if (m.ids.has('vodka') && m.ids.has('orange-juice')) return 'Screwdriver';
  if (m.ids.has('gin') && m.ids.has('tonic')) return 'Gin & Toxic';
  if (m.ids.has('vodka') && m.ids.has('kahlua')) return 'Black Russian';
  if (m.ids.has('champagne') && m.ids.has('orange-juice')) return 'Mimosa';
  if (m.ids.has('absinthe') && m.averageAbv > 45) return 'Green Fairy Inferno';
  if (m.variety >= 6) return 'Bar-Mat Swamp Water';
  return `${pours[0].name} & ${pours[1]?.name ?? 'Mystery'} Mix`;
}

/**
 * Resolves a distinct exaggerated death when the drink fails or matches a lethal combo.
 */
function pickSpecificDeath(
  pours: PourEntry[],
  m: DrinkMetrics,
  iceCubes: number,
  lemonTiming: 'none' | 'in_shaker' | 'garnish',
  finalScore: number
): { reaction: ReactionType; headline: string } | null {
  const { ids } = m;
  const tonicRatio = getRatioOf(pours, 'tonic', m.totalMl);
  const absintheRatio = getRatioOf(pours, 'absinthe', m.totalMl);

  if (m.totalMl < 15 && iceCubes >= 4) {
    return { reaction: 'frozen_ice', headline: 'Sub-Zero Brainfreeze!' };
  }
  if (m.totalMl < 15 || (ids.has('tonic') && tonicRatio > 0.68)) {
    return { reaction: 'anvil_16_tons', headline: '16 Tons!' };
  }
  if (ids.has('sambuca') && ids.has('lime-juice') && ids.has('tonic')) {
    return { reaction: 'electrocuted', headline: '10,000 Volts!' };
  }
  if (ids.has('tequila') && ids.has('absinthe') && ids.has('champagne')) {
    return { reaction: 'rocket_launch', headline: 'Houston, We Have Liftoff!' };
  }
  if (ids.has('calvados') && ids.has('passionfruit-juice') && ids.has('absinthe')) {
    return { reaction: 'ufo_abduction', headline: 'Abducted By Aliens!' };
  }
  if (ids.has('champagne') && ids.has('cognac') && ids.has('tonic')) {
    return { reaction: 'piano_crush', headline: 'Grand Piano Finale!' };
  }
  if (ids.has('triple-sec') && ids.has('passionfruit-juice') && ids.has('champagne')) {
    return { reaction: 'disco_fever_collapse', headline: 'Boogie Overload!' };
  }
  if (ids.has('whiskey') && ids.has('sambuca') && ids.has('cranberry-juice')) {
    return { reaction: 'eyes_pop_out', headline: 'Awooga Meltdown!' };
  }
  if (ids.has('passionfruit-juice') && ids.has('rum') && ids.has('tonic')) {
    return { reaction: 'swallowed_piranha', headline: 'Something Bit Back!' };
  }
  if (ids.has('kahlua') && ids.has('rum') && ids.has('sambuca')) {
    return { reaction: 'ghost_scare', headline: 'Scared Out Of His Skin!' };
  }
  if (ids.has('vermouth') && ids.has('gin') && ids.has('creme-de-cacao')) {
    return { reaction: 'shrunk_tiny', headline: 'Honey, I Shrunk Miguel!' };
  }
  if (ids.has('absinthe') && ids.has('lime-juice') && ids.has('vermouth')) {
    return { reaction: 'melted_acid', headline: 'Radioactive Meltdown!' };
  }
  if (ids.has('vermouth') && ids.has('kahlua')) {
    return { reaction: 'turned_stone', headline: 'Medusa’s Nightcap!' };
  }
  if (ids.has('creme-de-menthe') && ids.has('lime-juice')) {
    return { reaction: 'turned_frog', headline: 'Ribbit?!' };
  }
  if (ids.has('champagne') && ids.has('tonic')) {
    return { reaction: 'head_inflate', headline: 'Balloon Head!' };
  }
  if (absintheRatio >= 0.55 || (m.averageAbv >= 48 && (ids.has('absinthe') || ids.has('tequila')))) {
    return { reaction: 'fire_breath', headline: 'Spitting Flames!' };
  }
  if (m.variety >= 6 || (ids.has('kahlua') && ids.has('creme-de-menthe')) || (ids.has('tonic') && ids.has('orange-juice'))) {
    return { reaction: 'vomit', headline: 'My Tummy Feels Funny...' };
  }
  if (ids.has('gin') && ids.has('tonic') && finalScore < 3400) {
    return { reaction: 'lethal_collapse', headline: 'Lethal Drinking!' };
  }
  if (m.variety === 1 && m.averageAbv >= 35 && !ids.has('vodka')) {
    return { reaction: 'angel_heaven', headline: 'Have A Happy Afterlife!' };
  }

  // Fallback rotation across remaining deaths if the drink scored poorly or has raw lemon
  if (finalScore < 2800 || (lemonTiming === 'in_shaker' && finalScore < 4200)) {
    const signatureIndex = Math.round(m.totalMl + m.variety * 7 + iceCubes * 3) % 10;
    const lowScoreDeaths: Array<{ reaction: ReactionType; headline: string }> = [
      { reaction: 'electrocuted', headline: 'Shockingly Bad!' },
      { reaction: 'melted_acid', headline: 'Battery Acid Surprise!' },
      { reaction: 'turned_stone', headline: 'Petrified By Taste!' },
      { reaction: 'shrunk_tiny', headline: 'Microscopic Disaster!' },
      { reaction: 'ufo_abduction', headline: 'Beam Me Outta Here!' },
      { reaction: 'ghost_scare', headline: 'Soul Left His Body!' },
      { reaction: 'swallowed_piranha', headline: 'Glass Monster Attack!' },
      { reaction: 'turned_frog', headline: 'Swamp Water Curse!' },
      { reaction: 'piano_crush', headline: 'Key-Note Tragedy!' },
      { reaction: 'eyes_pop_out', headline: 'Eye-Poppingly Awful!' },
    ];
    return lowScoreDeaths[signatureIndex];
  }

  return null;
}

export function evaluateCocktail(
  pours: PourEntry[],
  iceCubes: number,
  lemonTiming: 'none' | 'in_shaker' | 'garnish',
  shakeProgress: number,
  exploded: boolean
): CocktailEvaluation {
  const m = analyzeMetrics(pours);
  const cocktailTitle = detectCocktailTitle(pours, m);

  if (exploded) {
    return {
      score: 0,
      reaction: 'shaker_explosion',
      headline: 'Too Much Shaking!',
      cocktailTitle: 'Volatile Nitro-Shaker',
      isFatal: true,
      flavorSummary: "It's a cocktail, not a milkshake! Do be a little less heavy-handed.",
    };
  }

  let score = m.baseScore;

  if (m.variety <= 1 || m.variety > 6) {
    score *= 0.5;
  } else if (m.variety >= 3 && m.variety <= 5) {
    score *= 1.1;
  }

  if (iceCubes >= 1 && iceCubes <= 3) {
    score += 1000;
  } else if (iceCubes >= 5) {
    score -= 400;
  }

  if (lemonTiming === 'in_shaker') {
    score -= 100;
  } else if (lemonTiming === 'garnish') {
    score += 650;
  }

  const completedShakes = Math.round(shakeProgress);
  if (completedShakes >= 1 && completedShakes <= 4) {
    score += completedShakes * 220;
  } else if (completedShakes === 0 && m.variety > 1) {
    score -= 250;
  }

  const hasOrangeLiqueur = m.ids.has('triple-sec') || m.ids.has('cointreau');
  const hasCitrusOrBerry = m.ids.has('cranberry-juice') || m.ids.has('lime-juice');
  const vodkaRatio = getRatioOf(pours, 'vodka', m.totalMl);
  if (m.ids.has('vodka') && vodkaRatio >= 0.45 && hasOrangeLiqueur && hasCitrusOrBerry && iceCubes >= 1 && iceCubes <= 3) {
    score += 1800;
  }

  const finalScore = Math.max(0, Math.round(score));
  const specificDeath = pickSpecificDeath(pours, m, iceCubes, lemonTiming, finalScore);

  if (specificDeath) {
    return {
      score: finalScore,
      reaction: specificDeath.reaction,
      headline: specificDeath.headline,
      cocktailTitle,
      isFatal: true,
      flavorSummary: `${Math.round(m.totalMl)} units, ${Math.round(m.averageAbv)}% ABV, ${m.variety} ingredient${m.variety === 1 ? '' : 's'}`,
    };
  }

  if (finalScore >= 7200 && m.totalMl >= MAX_SHAKER_ML * 0.55) {
    return {
      score: finalScore,
      reaction: 'perfect_mix',
      headline: 'YOU ROCK DUDE!',
      cocktailTitle,
      isFatal: false,
      flavorSummary: `${Math.round(m.totalMl)} units, ${Math.round(m.averageAbv)}% ABV`,
    };
  }

  if (finalScore >= 5200) {
    return {
      score: finalScore,
      reaction: 'air_guitar',
      headline: iceCubes === 0 ? 'A Little More Ice, Perhaps?' : 'Rockin’ Good Mix!',
      cocktailTitle,
      isFatal: false,
      flavorSummary: `${Math.round(m.totalMl)} units, ${Math.round(m.averageAbv)}% ABV`,
    };
  }

  if (finalScore >= 3400) {
    return {
      score: finalScore,
      reaction: 'surprisingly_adequate',
      headline: 'Surprisingly Adequate',
      cocktailTitle,
      isFatal: false,
      flavorSummary: `${Math.round(m.totalMl)} units, ${Math.round(m.averageAbv)}% ABV`,
    };
  }

  return {
    score: finalScore,
    reaction: 'boring_party',
    headline: 'Very Boring Party',
    cocktailTitle,
    isFatal: false,
    flavorSummary: `${Math.round(m.totalMl)} units, ${Math.round(m.averageAbv)}% ABV`,
  };
}

export function blendLiquidColor(pours: PourEntry[]): string {
  if (pours.length === 0) return '#d8ecf8';

  let total = 0;
  let rSum = 0;
  let gSum = 0;
  let bSum = 0;

  for (const p of pours) {
    const hex = p.liquidColor.replace('#', '');
    const r = parseInt(hex.slice(0, 2), 16) || 200;
    const g = parseInt(hex.slice(2, 4), 16) || 200;
    const b = parseInt(hex.slice(4, 6), 16) || 200;
    rSum += r * p.amountMl;
    gSum += g * p.amountMl;
    bSum += b * p.amountMl;
    total += p.amountMl;
  }

  if (total <= 0) return '#d8ecf8';
  const r = Math.round(rSum / total);
  const g = Math.round(gSum / total);
  const b = Math.round(bSum / total);

  return `rgb(${r}, ${g}, ${b})`;
}
