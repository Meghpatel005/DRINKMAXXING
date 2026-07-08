import {
  DEFAULT_OPENROUTER_MODEL,
  OPENROUTER_API_KEY_PLACEHOLDER,
  OPENROUTER_ENDPOINT,
  STORAGE_KEYS,
} from '../config/aiConfig';
import type {
  AIReviewResult,
  CocktailEvaluation,
  DrinkMemoryEntry,
  PourEntry,
} from '../types/game';

interface ReviewPayload {
  pours: PourEntry[];
  iceCubes: number;
  lemonTiming: 'none' | 'in_shaker' | 'garnish';
  shakeProgress: number;
  evaluation: CocktailEvaluation;
  history: DrinkMemoryEntry[];
}

export function resolveConfiguredApiKey(): string {
  const stored =
    typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEYS.apiKey) : null;
  if (stored && stored.trim() && stored.trim() !== OPENROUTER_API_KEY_PLACEHOLDER) {
    return stored.trim();
  }
  const envKey = import.meta.env.VITE_OPENROUTER_API_KEY as string | undefined;
  if (envKey && envKey.trim() && envKey.trim() !== OPENROUTER_API_KEY_PLACEHOLDER) {
    return envKey.trim();
  }
  return '';
}

export function resolveConfiguredModel(): string {
  const stored =
    typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEYS.model) : null;
  return stored?.trim() || DEFAULT_OPENROUTER_MODEL;
}

function summarizeHistory(history: DrinkMemoryEntry[]): string {
  if (history.length === 0) {
    return 'This is the player’s very first drink at the bar.';
  }

  const deathCount = history.filter(
    (h) => !['perfect_mix', 'air_guitar', 'surprisingly_adequate', 'boring_party'].includes(h.reaction)
  ).length;

  const ingredientCounts: Record<string, number> = {};
  for (const drink of history) {
    for (const p of drink.pours) {
      ingredientCounts[p.name] = (ingredientCounts[p.name] ?? 0) + 1;
    }
  }
  const topFavs = Object.entries(ingredientCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([name, count]) => `${name} (${count}x)`)
    .join(', ');

  const recentLines = history
    .slice(0, 3)
    .map((h, i) => {
      const recipe =
        h.pours.map((p) => `${Math.round((p.amountMl / 180) * 100)}% ${p.name}`).join(' + ') ||
        'Empty glass';
      return `${i + 1}. "${h.cocktailTitle}" [${recipe}] -> Outcome: ${h.reaction} (score ${h.score})`;
    })
    .join('\n');

  return [
    `Total past drinks served to Miguel: ${history.length}. Times player killed Miguel: ${deathCount}.`,
    topFavs ? `Player's most abused ingredients: ${topFavs}.` : '',
    `Most recent drinks:\n${recentLines}`,
  ]
    .filter(Boolean)
    .join('\n');
}

function formatCurrentRecipe(payload: ReviewPayload): string {
  const pourLines =
    payload.pours.length > 0
      ? payload.pours
          .map((p) => `- ${Math.round((p.amountMl / 180) * 100)}% glass of ${p.name}`)
          .join('\n')
      : '- Literally zero liquid (just air!)';

  return [
    `Cocktail Name: ${payload.evaluation.cocktailTitle}`,
    `Poured Proportions:\n${pourLines}`,
    `Ice cubes: ${payload.iceCubes}`,
    `Lemon: ${payload.lemonTiming}`,
    `Shakes: ${payload.shakeProgress.toFixed(1)}`,
    `Score: ${payload.evaluation.score}`,
    `Miguel's physical reaction/death: ${payload.evaluation.headline} (${payload.evaluation.reaction})`,
  ].join('\n');
}

function buildLocalFallbackReview(payload: ReviewPayload, errorHint?: string): AIReviewResult {
  const { pours, iceCubes, lemonTiming, shakeProgress, evaluation, history } = payload;
  const biggestPour = [...pours].sort((a, b) => b.amountMl - a.amountMl)[0];
  const biggestPct = biggestPour ? Math.round((biggestPour.amountMl / 180) * 100) : 0;
  const prev = history[0];

  const memoryCallout = prev
    ? prev.pours.some((p) => p.ingredientId === biggestPour?.ingredientId)
      ? `Didn't we just go through ${biggestPour?.name ?? 'this nightmare'} last round?!`
      : `First you served me "${prev.cocktailTitle}", and now THIS?!`
    : '';

  const roasts: Partial<Record<typeof evaluation.reaction, string>> = {
    shaker_explosion: `You held SHAKE for ${shakeProgress.toFixed(1)} cycles! My mustache is fused to my eyebrows. ${memoryCallout}`,
    anvil_16_tons: biggestPour
      ? `${biggestPct}% ${biggestPour.name}?! Even a 16-ton anvil tastes better than this garbage. ${memoryCallout}`
      : `An empty glass?! The ceiling dropped 16 tons of iron out of sheer disappointment.`,
    angel_heaven: `${biggestPct}% straight ${biggestPour?.name ?? 'poison'} sent my soul straight to Saint Peter. ${memoryCallout}`,
    fire_breath: `You poured ${biggestPct}% ${biggestPour?.name ?? 'rocket fuel'}! My esophagus is now a flamethrower. ${memoryCallout}`,
    vomit: `Mixing ${pours.map((p) => p.name).slice(0, 3).join(', ')}? My stomach just filed a restraining order. ${memoryCallout}`,
    frozen_ice: `${iceCubes} ice cubes and barely any booze! Congratulations, you built an igloo in a martini glass.`,
    lethal_collapse: `That ${pours.map((p) => p.name).join(' + ')} tastes like furniture polish. Tell my bow tie I loved it.`,
    electrocuted: `Sambuca, Lime, and Tonic?! My skeleton is glowing at 10,000 volts! ${memoryCallout}`,
    head_inflate: `That fizzy ${biggestPour?.name ?? 'mix'} inflated my cranium like a carnival balloon!`,
    melted_acid: `This toxic ${pours.map((p) => p.name).join(' + ')} melted me straight through the gold bar!`,
    rocket_launch: `Tequila, Absinthe, and Champagne?! Tell Houston my bow tie just entered orbit!`,
    shrunk_tiny: `You shrank me to the size of an olive! This ${evaluation.cocktailTitle} is cursed!`,
    turned_stone: `Dry Vermouth and Kahlúa turned me into solid granite. At least I look distinguished.`,
    ufo_abduction: `That alien green mix beamed me straight into a flying saucer! ${memoryCallout}`,
    ghost_scare: `So awful my own skeleton jumped out of my skin and ran for the door!`,
    swallowed_piranha: `A literal piranha just jumped out of my martini glass and bit my nose!`,
    turned_frog: `Mint and Lime turned me into a frog! *Ribbit* — and I still look judgmental.`,
    piano_crush: `Classy ingredients, tragic taste—a grand piano just fell on my skull!`,
    disco_fever_collapse: `Too much tropical sugar—I spun straight into a disco coma!`,
    eyes_pop_out: `Whiskey, Sambuca, and Cranberry made my eyeballs launch across the bar!`,
    perfect_mix: `Magnifique! ${biggestPct}% ${biggestPour?.name ?? 'spirit'}${lemonTiming === 'garnish' ? ' with that crisp lemon garnish' : ''}—now THAT is mixology!`,
    air_guitar: `Whoa, ${evaluation.cocktailTitle} actually slaps! ${iceCubes === 0 ? 'Just toss in an ice cube next time!' : 'Almost legendary!'}`,
    surprisingly_adequate: `Huh... ${pours.map((p) => p.name).join(' & ')} is weirdly drinkable. Don't let it go to your head.`,
    boring_party: `You poured ${biggestPct}% ${biggestPour?.name ?? 'nothing'} for... this? Tastes like wet cardboard. ${memoryCallout}`,
  };

  return {
    commentary: (roasts[evaluation.reaction] ?? 'What did you just feed me?!').trim(),
    source: 'local',
    errorHint,
  };
}

export async function generateMiguelAIReview(payload: ReviewPayload): Promise<AIReviewResult> {
  const apiKey = resolveConfiguredApiKey();
  if (!apiKey) {
    return buildLocalFallbackReview(payload);
  }

  const model = resolveConfiguredModel();
  const systemPrompt = [
    'You are Miguel, the dramatic, deadpan-yet-unhinged cartoon bartender from "Bartender: The Right Mix".',
    'You just sipped a martini glass of whatever the player mixed for you and suffered the exact physical reaction/death listed.',
    'Write a SHORT, punchy, hilarious 1-2 sentence reaction (max 42 words).',
    'RULES:',
    '- Explicitly roast or praise the EXACT percentages and bottles they poured (e.g. "70% Absinthe and 30% Tonic?! Tastes like melted flip-flops!").',
    '- Reference their past drinking history / bad habits from memory when relevant (e.g. if they keep killing you or repeating a bottle).',
    '- Match the exact absurd outcome (e.g. turned into a frog, electrocuted, crushed by a piano, abducted by UFO, melted, etc.).',
    '- Plain text only, no hashtags, no markdown.',
  ].join('\n');

  const userPrompt = [
    'CURRENT DRINK:',
    formatCurrentRecipe(payload),
    '',
    'PLAYER MEMORY:',
    summarizeHistory(payload.history),
  ].join('\n');

  try {
    const response = await fetch(OPENROUTER_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : 'http://localhost',
        'X-Title': 'Bartender: The Right Mix AI Edition',
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        max_tokens: 130,
        temperature: 0.9,
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      return buildLocalFallbackReview(
        payload,
        `OpenRouter returned HTTP ${response.status}${errText ? `: ${errText.slice(0, 90)}` : ''}`
      );
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
      model?: string;
    };

    const text = data.choices?.[0]?.message?.content?.trim();
    if (!text) {
      return buildLocalFallbackReview(payload, 'Empty response from OpenRouter model.');
    }

    return {
      commentary: text.replace(/^["']|["']$/g, ''),
      source: 'openrouter',
      modelUsed: data.model || model,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Network request failed';
    return buildLocalFallbackReview(payload, `OpenRouter request failed: ${message}`);
  }
}
